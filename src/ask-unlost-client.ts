/**
 * UNLOST — Curated Guidance Desk Bridge (Local Verified Library Only)
 * External AI backend endpoints and API URL environment variables have been disabled.
 */

export interface AskBackendResponse {
  ok: boolean;
  mode: 'curated-library';
  html?: string;
  text?: string;
  error?: string;
}

const UnlostAiBridge = {
  isLiveBackendConfigured(): boolean {
    return false;
  },

  getModeSummary(): { mode: 'curated-library'; badge: string; note: string } {
    return {
      mode: 'curated-library',
      badge: 'VERIFIED GUIDANCE LIBRARY',
      note: 'UNLOST runs cleanly on its verified local career, college, exam, scholarship, and skills library with no external AI API configuration required.',
    };
  },

  async queryBackend(): Promise<AskBackendResponse> {
    return { ok: false, mode: 'curated-library' };
  },
};

declare global {
  interface Window {
    UnlostAiBridge: typeof UnlostAiBridge;
  }
}

window.UnlostAiBridge = UnlostAiBridge;

export default UnlostAiBridge;
