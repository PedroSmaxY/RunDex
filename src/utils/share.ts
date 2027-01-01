export type ShareOutcome = 'shared' | 'copied' | 'cancelled' | 'failed';

export interface SharePayload {
  title: string;
  text?: string;
  url: string;
}

function isMobileOrTouchDevice(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  const coarsePointer =
    typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
  const mobileUa = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  return coarsePointer || mobileUa;
}

function fallbackCopyText(text: string): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Uses the native Web Share Sheet on iOS and Android when available,
 * and falls back to copying the URL to the clipboard (with execCommand fallback)
 * on desktop or unsupported browsers.
 */
export async function shareOrCopyUrl(payload: SharePayload): Promise<ShareOutcome> {
  if (typeof navigator === 'undefined') return 'failed';

  if (isMobileOrTouchDevice() && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: payload.title,
        text: payload.text,
        url: payload.url,
      });
      return 'shared';
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to clipboard copy if native share fails (e.g., non-HTTPS local network)
    }
  }

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(payload.url);
      return 'copied';
    }
  } catch {
    // Fall through to textarea execCommand fallback
  }

  if (fallbackCopyText(payload.url)) {
    return 'copied';
  }

  return 'failed';
}
