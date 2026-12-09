/**
 * UNLOST — Ask UNLOST AI Client Bridge
 * Supports an optional secure backend endpoint (VITE_ASK_UNLOST_API_URL) so private AI API keys
 * NEVER appear in frontend browser bundles. When no backend URL is configured, operates
 * transparently in Curated UNLOST Guidance Mode using verified platform data.
 */

export interface AskBackendResponse {
  ok: boolean;
  mode: 'backend-ai' | 'curated-library';
  html?: string;
  text?: string;
  error?: string;
}

function getBackendUrl(): string {
  const raw = (import.meta.env.VITE_ASK_UNLOST_API_URL || '').trim();
  if (/^https:\/\/[^\s]+/i.test(raw) || /^http:\/\/localhost(:\d+)?\/[^\s]*/i.test(raw)) {
    return raw;
  }
  return '';
}

const UnlostAiBridge = {
  isLiveBackendConfigured(): boolean {
    return Boolean(getBackendUrl());
  },

  getModeSummary(): { mode: 'backend-ai' | 'curated-library'; badge: string; note: string } {
    if (this.isLiveBackendConfigured()) {
      return {
        mode: 'backend-ai',
        badge: 'LIVE AI BACKEND CONNECTED',
        note: 'Connected to your configured server-side AI endpoint. All responses remain indicative educational guidance — verify admission cutoffs and deadlines on official portals.',
      };
    }
    return {
      mode: 'curated-library',
      badge: 'CURATED GUIDANCE DESK',
      note: 'Running on UNLOST’s verified local career, college, exam, scholarship, and skills library (no external AI key required in browser). To enable live LLM replies, deploy a secure server-side endpoint and set VITE_ASK_UNLOST_API_URL.',
    };
  },

  async queryBackend(
    question: string,
    profile: Record<string, unknown>
  ): Promise<AskBackendResponse> {
    const endpoint = getBackendUrl();
    if (!endpoint) {
      return { ok: false, mode: 'curated-library' };
    }

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 14000);
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          studentContext: {
            educationLevel: profile.educationLevel || '',
            stream: profile.stream || '',
            state: profile.state || '',
            educationBudget: profile.educationBudget || '',
            itrStatus: profile.itrStatus || '',
          },
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (!res.ok) {
        return {
          ok: false,
          mode: 'curated-library',
          error: `Backend returned HTTP ${res.status}`,
        };
      }

      const data = (await res.json()) as { answer?: string; reply?: string; message?: string };
      const text = String(data.answer || data.reply || data.message || '').trim();
      if (!text) {
        return { ok: false, mode: 'curated-library', error: 'Empty backend response' };
      }

      return { ok: true, mode: 'backend-ai', text };
    } catch {
      return {
        ok: false,
        mode: 'curated-library',
        error: 'Live AI backend unreachable — falling back to UNLOST curated guidance.',
      };
    }
  },
};

declare global {
  interface Window {
    UnlostAiBridge: typeof UnlostAiBridge;
  }
}

window.UnlostAiBridge = UnlostAiBridge;

export default UnlostAiBridge;
