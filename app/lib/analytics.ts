declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
  }
}

/** Send a named event to Microsoft Clarity (no-op when Clarity is off). */
export function trackEvent(name: string) {
  if (typeof window === 'undefined') return;
  window.clarity?.('event', name);
}

/** Attach a key/value tag to the current Clarity session (no-op when Clarity is off). */
export function setSessionTag(key: string, value: string) {
  if (typeof window === 'undefined') return;
  window.clarity?.('set', key, value);
}
