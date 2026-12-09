/**
 * UNLOST — Supabase Authentication & RLS-Protected Student Workspace Sync
 * Uses official @supabase/supabase-js SDK with Vite public environment variables:
 *   - VITE_SUPABASE_URL
 *   - VITE_SUPABASE_ANON_KEY (publishable/anon key only — NEVER service_role)
 */

import { createClient, type Session, type SupabaseClient, type User } from '@supabase/supabase-js';
import {
  mapSupabaseAuthError,
  sanitizeInternalRedirect,
  validateLoginInput,
  validateNewPasswordInput,
  validateRegisterInput,
} from './utils/unlost-logic';

export interface SavedReportRecord {
  id: string;
  report_type: string;
  title: string;
  summary: string;
  payload: Record<string, unknown>;
  created_at: string;
}

export interface AuthActionResult {
  ok: boolean;
  error?: string;
  message?: string;
  needsEmailVerification?: boolean;
  user?: User | null;
}

const SAVED_REPORTS_CACHE_KEY = 'unlost_saved_reports_cache';
const SESSION_EXPIRED_KEY = 'unlost_session_expired_notice';

function getEnvConfig(): { url: string; anonKey: string; configured: boolean } {
  const url = (import.meta.env.VITE_SUPABASE_URL || '').trim();
  const anonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();
  const looksValidUrl = /^https:\/\/[a-z0-9.-]+/i.test(url) || /^http:\/\/localhost(:\d+)?/i.test(url);
  const looksValidKey = anonKey.length >= 20 && !anonKey.includes('YOUR_');
  return {
    url,
    anonKey,
    configured: looksValidUrl && looksValidKey,
  };
}

function getBaseHref(): string {
  // Resolves current directory preserving GitHub Pages base path (/Beunlost-/) and local dev (/)
  return new URL('./', window.location.href).href;
}

function buildPageUrl(relativePage: string): string {
  const clean = relativePage.replace(/^\.?\//, '');
  return new URL(clean, getBaseHref()).href;
}

let supabaseInstance: SupabaseClient | null = null;
let currentSession: Session | null = null;
let currentUser: User | null = null;
let isRecoveryMode = false;
let initialized = false;
let readyPromise: Promise<void> | null = null;

function ensureClient(): SupabaseClient | null {
  if (supabaseInstance) return supabaseInstance;
  const { url, anonKey, configured } = getEnvConfig();
  if (!configured) return null;

  supabaseInstance = createClient(url, anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storageKey: 'unlost_supabase_auth',
    },
  });
  return supabaseInstance;
}

function getDisplayNameFromUser(user: User | null): string {
  if (!user) return '';
  const meta = user.user_metadata || {};
  const fromMeta = String(meta.full_name || meta.name || '').trim();
  if (fromMeta) return fromMeta;
  if (user.email) {
    return user.email.split('@')[0];
  }
  return 'Student';
}

function notifyAuthChanged(): void {
  updateGlobalNavAuthControls();
  window.dispatchEvent(
    new CustomEvent('unlost-auth-changed', {
      detail: {
        user: currentUser,
        session: currentSession,
        configured: getEnvConfig().configured,
        isAuthenticated: Boolean(currentUser),
        isRecoveryMode,
      },
    })
  );
}

/**
 * Updates the small Login button (logged out) or Dashboard + Logout buttons (logged in)
 * inside .nav-actions across every site page while keeping the existing New Year 2027 layout intact.
 */
function updateGlobalNavAuthControls(): void {
  const navActionsList = document.querySelectorAll('.nav-actions');
  const authenticated = Boolean(currentUser);

  navActionsList.forEach((actionsEl) => {
    let slot = actionsEl.querySelector('.nav-auth-slot') as HTMLElement | null;
    if (!slot) {
      slot = document.createElement('div');
      slot.className = 'nav-auth-slot';
      actionsEl.insertBefore(slot, actionsEl.firstChild);
    }

    // Clear previous controls safely
    slot.textContent = '';

    if (authenticated) {
      const dashLink = document.createElement('a');
      dashLink.href = './dashboard.html';
      dashLink.className = 'btn btn-outline btn-nav-auth';
      dashLink.textContent = 'Dashboard';
      dashLink.setAttribute('aria-label', 'Open Student Dashboard');

      const logoutBtn = document.createElement('button');
      logoutBtn.type = 'button';
      logoutBtn.className = 'btn btn-ghost btn-nav-auth btn-nav-logout';
      logoutBtn.textContent = 'Logout';
      logoutBtn.setAttribute('aria-label', 'Log out of UNLOST');
      logoutBtn.addEventListener('click', async () => {
        logoutBtn.disabled = true;
        logoutBtn.textContent = 'Logging out…';
        await UnlostAuth.signOut();
      });

      slot.appendChild(dashLink);
      slot.appendChild(logoutBtn);
    } else {
      const loginLink = document.createElement('a');
      loginLink.href = './login.html';
      loginLink.className = 'btn btn-outline btn-nav-auth';
      loginLink.textContent = 'Login';
      loginLink.setAttribute('aria-label', 'Login to UNLOST');
      slot.appendChild(loginLink);
    }
  });

  // Also keep mobile nav drawer auth link in sync if present
  document.querySelectorAll('.nav-links').forEach((navUl) => {
    navUl.querySelectorAll('.mobile-auth-nav-item').forEach((el) => el.remove());

    if (authenticated) {
      const dashLi = document.createElement('li');
      dashLi.className = 'mobile-auth-nav-item';
      const dashA = document.createElement('a');
      dashA.href = './dashboard.html';
      dashA.className = 'nav-link';
      dashA.textContent = 'Dashboard';
      dashLi.appendChild(dashA);

      const outLi = document.createElement('li');
      outLi.className = 'mobile-auth-nav-item';
      const outBtn = document.createElement('button');
      outBtn.type = 'button';
      outBtn.className = 'nav-link mobile-auth-logout-btn';
      outBtn.textContent = 'Logout';
      outBtn.addEventListener('click', async () => {
        await UnlostAuth.signOut();
      });
      outLi.appendChild(outBtn);

      navUl.appendChild(dashLi);
      navUl.appendChild(outLi);
    } else {
      const loginLi = document.createElement('li');
      loginLi.className = 'mobile-auth-nav-item';
      const loginA = document.createElement('a');
      loginA.href = './login.html';
      loginA.className = 'nav-link';
      loginA.textContent = 'Login / Create Account';
      loginLi.appendChild(loginA);
      navUl.appendChild(loginLi);
    }
  });
}

async function syncWorkspaceFromCloud(): Promise<void> {
  const client = ensureClient();
  if (!client || !currentUser) return;

  const userId = currentUser.id;
  const userName = getDisplayNameFromUser(currentUser);
  const userEmail = currentUser.email || '';

  // Seed local profile with authenticated full name & email immediately
  try {
    const existingRaw = localStorage.getItem('unlost_student_profile');
    const existingProfile = existingRaw ? JSON.parse(existingRaw) : {};
    const mergedInitial = {
      ...existingProfile,
      fullName: existingProfile.fullName || userName,
      email: userEmail || existingProfile.email || '',
    };
    localStorage.setItem('unlost_student_profile', JSON.stringify(mergedInitial));
  } catch {
    // ignore storage errors
  }

  try {
    const [profileRes, savedRes, reportsRes] = await Promise.all([
      client.from('student_profiles').select('full_name, email, profile_data').eq('user_id', userId).maybeSingle(),
      client
        .from('student_saved_items')
        .select('bookmarks, scholarship_statuses, completed_milestones, completed_skills, weekly_goals')
        .eq('user_id', userId)
        .maybeSingle(),
      client
        .from('student_reports')
        .select('id, report_type, title, summary, payload, created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(20),
    ]);

    if (profileRes.data) {
      const cloudData = (profileRes.data.profile_data || {}) as Record<string, unknown>;
      const mergedProfile = {
        ...cloudData,
        fullName: profileRes.data.full_name || String(cloudData.fullName || '') || userName,
        email: profileRes.data.email || userEmail,
      };
      localStorage.setItem('unlost_student_profile', JSON.stringify(mergedProfile));
    }

    if (savedRes.data) {
      if (savedRes.data.bookmarks) {
        localStorage.setItem('unlost_student_bookmarks', JSON.stringify(savedRes.data.bookmarks));
      }
      if (savedRes.data.scholarship_statuses) {
        localStorage.setItem('unlost_scholarship_status', JSON.stringify(savedRes.data.scholarship_statuses));
      }
      if (Array.isArray(savedRes.data.completed_milestones) && savedRes.data.completed_milestones.length > 0) {
        localStorage.setItem('unlost_completed_milestones', JSON.stringify(savedRes.data.completed_milestones));
      }
      if (Array.isArray(savedRes.data.completed_skills) && savedRes.data.completed_skills.length > 0) {
        localStorage.setItem('unlost_completed_skills', JSON.stringify(savedRes.data.completed_skills));
      }
      if (Array.isArray(savedRes.data.weekly_goals) && savedRes.data.weekly_goals.length > 0) {
        localStorage.setItem('unlost_weekly_goals', JSON.stringify(savedRes.data.weekly_goals));
      }
    }

    if (Array.isArray(reportsRes.data)) {
      localStorage.setItem(SAVED_REPORTS_CACHE_KEY, JSON.stringify(reportsRes.data));
      // Also restore latest Career DNA survey result so PDF download works across devices
      const latestSurvey = reportsRes.data.find((r) => r.report_type === 'career-dna' && r.payload);
      if (latestSurvey && latestSurvey.payload) {
        localStorage.setItem('unlost_survey_result', JSON.stringify(latestSurvey.payload));
      }
    }
  } catch {
    // Tables may not be created yet; keep auth session functional without breaking UI
  }
}

async function saveProfileToCloud(profile: Record<string, unknown>): Promise<boolean> {
  const client = ensureClient();
  if (!client || !currentUser) return false;
  try {
    const { error } = await client.from('student_profiles').upsert(
      {
        user_id: currentUser.id,
        full_name: String(profile.fullName || getDisplayNameFromUser(currentUser)),
        email: currentUser.email || String(profile.email || ''),
        profile_data: profile,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id' }
    );
    return !error;
  } catch {
    return false;
  }
}

async function saveWorkspaceItemsToCloud(): Promise<boolean> {
  const client = ensureClient();
  if (!client || !currentUser) return false;
  try {
    const bookmarks = JSON.parse(localStorage.getItem('unlost_student_bookmarks') || '{}');
    const scholarshipStatuses = JSON.parse(localStorage.getItem('unlost_scholarship_status') || '{}');
    const completedMilestones = JSON.parse(localStorage.getItem('unlost_completed_milestones') || '[]');
    const completedSkills = JSON.parse(localStorage.getItem('unlost_completed_skills') || '[]');
    const weeklyGoals = JSON.parse(localStorage.getItem('unlost_weekly_goals') || '[]');

    const { error } = await client.from('student_saved_items').upsert(
      {
        user_id: currentUser.id,
        bookmarks,
        scholarship_statuses: scholarshipStatuses,
        completed_milestones: completedMilestones,
        completed_skills: completedSkills,
        weekly_goals: weeklyGoals,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id' }
    );
    return !error;
  } catch {
    return false;
  }
}

async function saveReportToCloud(input: {
  reportType: string;
  title: string;
  summary: string;
  payload: Record<string, unknown>;
}): Promise<boolean> {
  const client = ensureClient();
  if (!client || !currentUser) return false;
  try {
    const { data, error } = await client
      .from('student_reports')
      .insert({
        user_id: currentUser.id,
        report_type: input.reportType,
        title: input.title,
        summary: input.summary,
        payload: input.payload,
      })
      .select('id, report_type, title, summary, payload, created_at')
      .single();

    if (!error && data) {
      const cached = getCachedReports();
      const updated = [data as SavedReportRecord, ...cached.filter((r) => r.id !== data.id)].slice(0, 20);
      localStorage.setItem(SAVED_REPORTS_CACHE_KEY, JSON.stringify(updated));
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

function getCachedReports(): SavedReportRecord[] {
  try {
    const raw = localStorage.getItem(SAVED_REPORTS_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function fetchSavedReports(): Promise<SavedReportRecord[]> {
  const client = ensureClient();
  if (!client || !currentUser) return [];
  try {
    const { data, error } = await client
      .from('student_reports')
      .select('id, report_type, title, summary, payload, created_at')
      .eq('user_id', currentUser.id)
      .order('created_at', { ascending: false })
      .limit(20);
    if (!error && Array.isArray(data)) {
      localStorage.setItem(SAVED_REPORTS_CACHE_KEY, JSON.stringify(data));
      return data as SavedReportRecord[];
    }
  } catch {
    // fallback to cached
  }
  return getCachedReports();
}

const UnlostAuth = {
  isConfigured(): boolean {
    return getEnvConfig().configured;
  },

  getSetupInstructions(): string {
    return 'Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment (.env or GitHub Actions repository variables) and run supabase/schema.sql in your Supabase SQL Editor to activate live sign-in and cloud sync.';
  },

  validateLoginInput,
  validateRegisterInput,
  validateNewPasswordInput,
  sanitizeInternalRedirect,
  mapSupabaseAuthError,

  async init(): Promise<void> {
    if (readyPromise) return readyPromise;
    readyPromise = (async () => {
      const client = ensureClient();
      updateGlobalNavAuthControls();

      if (!client) {
        initialized = true;
        notifyAuthChanged();
        return;
      }

      try {
        const { data, error } = await client.auth.getSession();
        if (error) {
          const msg = error.message || '';
          if (msg.toLowerCase().includes('expired') || msg.toLowerCase().includes('refresh')) {
            try {
              sessionStorage.setItem(SESSION_EXPIRED_KEY, '1');
            } catch {
              // ignore
            }
          }
          currentSession = null;
          currentUser = null;
        } else {
          currentSession = data.session;
          currentUser = data.session?.user || null;
          if (currentUser) {
            await syncWorkspaceFromCloud();
          }
        }
      } catch {
        currentSession = null;
        currentUser = null;
      }

      client.auth.onAuthStateChange(async (event, session) => {
        currentSession = session;
        currentUser = session?.user || null;
        if (event === 'PASSWORD_RECOVERY') {
          isRecoveryMode = true;
        } else if (event === 'SIGNED_OUT') {
          isRecoveryMode = false;
        }

        if (event === 'SIGNED_IN' && currentUser) {
          await syncWorkspaceFromCloud();
        }
        notifyAuthChanged();
      });

      initialized = true;
      notifyAuthChanged();
    })();
    return readyPromise;
  },

  async ready(): Promise<void> {
    return this.init();
  },

  isInitialized(): boolean {
    return initialized;
  },

  getUser(): User | null {
    return currentUser;
  },

  getSession(): Session | null {
    return currentSession;
  },

  isAuthenticated(): boolean {
    return Boolean(currentUser);
  },

  getDisplayName(): string {
    return getDisplayNameFromUser(currentUser);
  },

  isRecoverySession(): boolean {
    return isRecoveryMode;
  },

  consumeExpiredNotice(): boolean {
    try {
      const flag = sessionStorage.getItem(SESSION_EXPIRED_KEY);
      if (flag) {
        sessionStorage.removeItem(SESSION_EXPIRED_KEY);
        return true;
      }
    } catch {
      // ignore
    }
    return false;
  },

  async signUp(params: { fullName: string; email: string; password: string; confirmPassword: string }): Promise<AuthActionResult> {
    const check = validateRegisterInput(params.fullName, params.email, params.password, params.confirmPassword);
    if (!check.valid) {
      return { ok: false, error: check.error };
    }

    const client = ensureClient();
    if (!client) {
      return {
        ok: false,
        error: 'Supabase authentication is not configured yet. ' + this.getSetupInstructions(),
      };
    }

    try {
      const { data, error } = await client.auth.signUp({
        email: params.email.trim(),
        password: params.password,
        options: {
          data: {
            full_name: params.fullName.trim(),
          },
          emailRedirectTo: buildPageUrl('login.html?verified=1'),
        },
      });

      if (error) {
        return { ok: false, error: mapSupabaseAuthError(error.message) };
      }

      // Supabase returns empty identities array when email is already registered and confirmation is enabled
      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        return {
          ok: false,
          error: 'An account with this email address already exists. Please log in or reset your password.',
        };
      }

      if (data.session) {
        currentSession = data.session;
        currentUser = data.session.user;
        await syncWorkspaceFromCloud();
        notifyAuthChanged();
        return {
          ok: true,
          user: data.user,
          needsEmailVerification: false,
          message: 'Account created! Redirecting to your UNLOST workspace…',
        };
      }

      return {
        ok: true,
        user: data.user,
        needsEmailVerification: true,
        message: 'Account created! Please check your email inbox and click the verification link before logging in.',
      };
    } catch (err) {
      return {
        ok: false,
        error: mapSupabaseAuthError(err instanceof Error ? err.message : String(err)),
      };
    }
  },

  async signIn(params: { email: string; password: string }): Promise<AuthActionResult> {
    const check = validateLoginInput(params.email, params.password);
    if (!check.valid) {
      return { ok: false, error: check.error };
    }

    const client = ensureClient();
    if (!client) {
      return {
        ok: false,
        error: 'Supabase authentication is not configured yet. ' + this.getSetupInstructions(),
      };
    }

    try {
      const { data, error } = await client.auth.signInWithPassword({
        email: params.email.trim(),
        password: params.password,
      });

      if (error) {
        const lower = (error.message || '').toLowerCase();
        return {
          ok: false,
          error: mapSupabaseAuthError(error.message),
          needsEmailVerification: lower.includes('email not confirmed') || lower.includes('email_not_confirmed'),
        };
      }

      currentSession = data.session;
      currentUser = data.user;
      await syncWorkspaceFromCloud();
      notifyAuthChanged();

      return {
        ok: true,
        user: data.user,
        message: 'Welcome back! Opening your workspace…',
      };
    } catch (err) {
      return {
        ok: false,
        error: mapSupabaseAuthError(err instanceof Error ? err.message : String(err)),
      };
    }
  },

  async signInWithGoogle(redirectTarget?: string | null): Promise<AuthActionResult> {
    const client = ensureClient();
    if (!client) {
      return {
        ok: false,
        error: 'Google login requires Supabase configuration first. ' + this.getSetupInstructions(),
      };
    }

    const safeTarget = sanitizeInternalRedirect(redirectTarget, './dashboard.html');
    try {
      const { error } = await client.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: buildPageUrl(safeTarget),
        },
      });
      if (error) {
        return { ok: false, error: mapSupabaseAuthError(error.message) };
      }
      return { ok: true, message: 'Redirecting to Google…' };
    } catch (err) {
      return {
        ok: false,
        error: mapSupabaseAuthError(err instanceof Error ? err.message : String(err)),
      };
    }
  },

  async resendVerification(email: string): Promise<AuthActionResult> {
    const cleanEmail = (email || '').trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      return { ok: false, error: 'Enter your email address above so we can resend your verification link.' };
    }

    const client = ensureClient();
    if (!client) {
      return {
        ok: false,
        error: 'Supabase authentication is not configured yet. ' + this.getSetupInstructions(),
      };
    }

    try {
      const { error } = await client.auth.resend({
        type: 'signup',
        email: cleanEmail,
        options: {
          emailRedirectTo: buildPageUrl('login.html?verified=1'),
        },
      });
      if (error) {
        return { ok: false, error: mapSupabaseAuthError(error.message) };
      }
      return {
        ok: true,
        message: 'Verification email sent. Please check your inbox and spam folder.',
      };
    } catch (err) {
      return {
        ok: false,
        error: mapSupabaseAuthError(err instanceof Error ? err.message : String(err)),
      };
    }
  },

  async sendPasswordReset(email: string): Promise<AuthActionResult> {
    const cleanEmail = (email || '').trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }

    const client = ensureClient();
    if (!client) {
      return {
        ok: false,
        error: 'Supabase authentication is not configured yet. ' + this.getSetupInstructions(),
      };
    }

    try {
      const { error } = await client.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: buildPageUrl('reset-password.html'),
      });
      if (error) {
        return { ok: false, error: mapSupabaseAuthError(error.message) };
      }
      return {
        ok: true,
        message: 'If an account matches that email, a password reset link has been sent to your inbox.',
      };
    } catch (err) {
      return {
        ok: false,
        error: mapSupabaseAuthError(err instanceof Error ? err.message : String(err)),
      };
    }
  },

  async updatePassword(newPassword: string, confirmPassword: string): Promise<AuthActionResult> {
    const check = validateNewPasswordInput(newPassword, confirmPassword);
    if (!check.valid) {
      return { ok: false, error: check.error };
    }

    const client = ensureClient();
    if (!client) {
      return {
        ok: false,
        error: 'Supabase authentication is not configured yet. ' + this.getSetupInstructions(),
      };
    }

    try {
      const { data, error } = await client.auth.updateUser({
        password: newPassword,
      });
      if (error) {
        return { ok: false, error: mapSupabaseAuthError(error.message) };
      }
      isRecoveryMode = false;
      currentUser = data.user;
      notifyAuthChanged();
      return {
        ok: true,
        user: data.user,
        message: 'Your password has been updated successfully.',
      };
    } catch (err) {
      return {
        ok: false,
        error: mapSupabaseAuthError(err instanceof Error ? err.message : String(err)),
      };
    }
  },

  async signOut(): Promise<void> {
    const client = ensureClient();
    if (client) {
      try {
        await client.auth.signOut();
      } catch {
        // continue clearing local auth state
      }
    }
    currentSession = null;
    currentUser = null;
    isRecoveryMode = false;
    try {
      localStorage.removeItem(SAVED_REPORTS_CACHE_KEY);
    } catch {
      // ignore
    }
    notifyAuthChanged();

    const w = window as unknown as { UnlostApp?: { showToast?: (msg: string) => void } };
    if (w.UnlostApp?.showToast) {
      w.UnlostApp.showToast('You have been logged out.');
    }

    // If on dashboard, reload to display the clean signed-out gate
    if (window.location.pathname.endsWith('dashboard.html')) {
      window.location.reload();
    }
  },

  syncWorkspaceFromCloud,
  saveProfileToCloud,
  saveWorkspaceItemsToCloud,
  saveReportToCloud,
  fetchSavedReports,
  getCachedReports,
  updateGlobalNavAuthControls,
};

declare global {
  interface Window {
    UnlostAuth: typeof UnlostAuth;
  }
}

window.UnlostAuth = UnlostAuth;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    void UnlostAuth.init();
  });
} else {
  void UnlostAuth.init();
}

export default UnlostAuth;
