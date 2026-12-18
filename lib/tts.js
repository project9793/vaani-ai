"use client";

// ---------------------------------------------------------------------------
// Preview playback.
//
// The design ships with a working preview: it speaks the script with the
// browser's own speech engine so every "Play" button in the UI makes sound
// without a backend. Replace `speak()` with a fetch to your TTS endpoint when
// you wire the real API — the component API stays identical.
// ---------------------------------------------------------------------------

let current = null;

export function stopSpeaking() {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  current = null;
}

export function isSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

/**
 * @param {string} text
 * @param {{lang?: string, rate?: number, pitch?: number, onEnd?: () => void}} opts
 */
export function speak(text, opts = {}) {
  if (!isSupported() || !text?.trim()) {
    opts.onEnd?.();
    return false;
  }
  const synth = window.speechSynthesis;
  synth.cancel();

  const u = new SpeechSynthesisUtterance(text.slice(0, 600));
  u.lang = opts.lang || "hi-IN";
  u.rate = Math.min(2, Math.max(0.5, opts.rate || 1));
  u.pitch = Math.min(2, Math.max(0, opts.pitch || 1));

  const voices = synth.getVoices();
  const base = (u.lang || "").split("-")[0];
  const match =
    voices.find((v) => v.lang === u.lang) ||
    voices.find((v) => v.lang?.startsWith(base));
  if (match) u.voice = match;

  u.onend = () => {
    current = null;
    opts.onEnd?.();
  };
  u.onerror = () => {
    current = null;
    opts.onEnd?.();
  };

  current = u;
  synth.speak(u);
  return true;
}
