"use client";

import { useState } from "react";
import Icon from "./Icon";
import Waveform from "./Waveform";
import { speak, stopSpeaking } from "@/lib/tts";
import { VOICES } from "@/lib/data";

const LANG_CODE = { Hindi: "hi-IN", English: "en-IN", Tamil: "ta-IN", Telugu: "te-IN", Marathi: "mr-IN", Urdu: "ur-IN", Bengali: "bn-IN", Kannada: "kn-IN", Gujarati: "gu-IN" };

const SAMPLE = {
  Hindi: "Namaste! Main aapki script ko awaaz deta hoon, bilkul insaan ki tarah.",
  English: "Hello! I can read your script in a warm, natural Indian English voice.",
  Tamil: "வணக்கம்! உங்கள் ஸ்கிரிப்டை இயல்பான குரலில் படிக்கிறேன்.",
  Telugu: "నమస్కారం! మీ స్క్రిప్ట్‌ను సహజమైన గొంతుతో చదువుతాను.",
  Marathi: "नमस्कार! मी तुमची स्क्रिप्ट नैसर्गिक आवाजात वाचतो.",
  Urdu: "سلام! میں آپ کی تحریر کو قدرتی آواز میں پڑھتا ہوں۔",
  Bengali: "নমস্কার! আমি আপনার স্ক্রিপ্ট স্বাভাবিক কণ্ঠে পড়ি।",
  Kannada: "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಸ್ಕ್ರಿಪ್ಟ್ ಅನ್ನು ಸಹಜ ಧ್ವನಿಯಲ್ಲಿ ಓದುತ್ತೇನೆ.",
  Gujarati: "નમસ્તે! હું તમારી સ્ક્રિપ્ટ કુદરતી અવાજમાં વાંચું છું.",
};

export default function VoicePreviewGrid({ voices = VOICES.slice(0, 8), columns = 4 }) {
  const [playingId, setPlayingId] = useState(null);

  function toggle(v) {
    if (playingId === v.id) {
      stopSpeaking();
      setPlayingId(null);
      return;
    }
    const ok = speak(SAMPLE[v.lang] || SAMPLE.Hindi, {
      lang: LANG_CODE[v.lang] || "hi-IN",
      rate: 0.95,
      onEnd: () => setPlayingId(null),
    });
    setPlayingId(ok ? v.id : null);
  }

  return (
    <div className={`grid g-${columns}`}>
      {voices.map((v) => {
        const isPlaying = playingId === v.id;
        return (
          <div className="voice-card" key={v.id}>
            <div className="row gap-12">
              <div className="voice-avatar">{v.name[0]}</div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div className="voice-name">{v.name}</div>
                <div className="voice-meta">
                  <span>{v.lang}</span>
                  <span>·</span>
                  <span>{v.gender}</span>
                </div>
              </div>
              <button
                className={`icon-btn ${isPlaying ? "on" : ""}`}
                onClick={() => toggle(v)}
                aria-label={`Play ${v.name}`}
              >
                <Icon name={isPlaying ? "pause" : "play"} size={14} />
              </button>
            </div>
            <div className="voice-desc">{v.desc}</div>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span className="pill" style={{ height: 24, fontSize: 11 }}>
                {v.tag}
              </span>
              <div style={{ width: 70, opacity: isPlaying ? 1 : 0.4 }}>
                <Waveform playing={isPlaying} bars_count={16} height={22} seed={v.name.length * 7} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
