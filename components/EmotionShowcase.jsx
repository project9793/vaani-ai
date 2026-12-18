"use client";

import { useState } from "react";
import Icon from "./Icon";
import Waveform from "./Waveform";
import { speak, stopSpeaking } from "@/lib/tts";
import { EMOTIONS } from "@/lib/data";

const LINES = {
  neutral: "Aaj ka episode thoda alag hai. Chaliye shuru karte hain.",
  cheerful: "Aaj ka episode toh ekdum dhamaka hai — chaliye shuru karte hain!",
  warm: "Aaj ka episode thoda khaas hai. Aaram se baithiye, shuru karte hain.",
  assertive: "Aaj ka episode yahin se shuru hota hai. Dhyan se suniye.",
  energetic: "Chalo chalo chalo — aaj ka episode shuru karte hain, full energy!",
  calm: "Aaj ka episode shaant hai. Saans lijiye, aur shuru karte hain.",
  sad: "Aaj ka episode… shayad thoda mushkil hai. Chaliye, shuru karte hain.",
  angry: "Maine pehle bhi kaha tha. Ab main dobara nahi samjhaunga.",
  fearful: "Kya… kya woh awaaz phir se aayi? Chaliye, jaldi shuru karte hain.",
  surprised: "Ek minute — yeh kaise ho gaya? Chaliye, shuru karte hain.",
  terrified: "Woh peeche hai. Peeche mat dekho. Chaliye, bhaagte hain.",
  relaxed: "Koi jaldi nahi hai. Chaliye, aaram se shuru karte hain.",
};

const RATE = { sad: 0.82, calm: 0.85, terrified: 1.25, energetic: 1.2, angry: 1.1, neutral: 0.95 };
const PITCH = { sad: 0.8, cheerful: 1.15, angry: 0.9, surprised: 1.2, terrified: 1.25, warm: 1.05 };

export default function EmotionShowcase() {
  const [active, setActive] = useState(EMOTIONS[1]);
  const [playing, setPlaying] = useState(false);

  function play() {
    if (playing) {
      stopSpeaking();
      setPlaying(false);
      return;
    }
    const ok = speak(LINES[active.id], {
      lang: "hi-IN",
      rate: RATE[active.id] || 0.95,
      pitch: PITCH[active.id] || 1,
      onEnd: () => setPlaying(false),
    });
    setPlaying(ok);
  }

  return (
    <div className="card" style={{ padding: 28 }}>
      <div className="chips" style={{ marginBottom: 22 }}>
        {EMOTIONS.map((e) => (
          <button
            key={e.id}
            className={`chip ${active.id === e.id ? "active" : ""}`}
            onClick={() => {
              setActive(e);
              stopSpeaking();
              setPlaying(false);
            }}
          >
            {e.label}
          </button>
        ))}
      </div>

      <div
        className="row gap-16"
        style={{
          justifyContent: "space-between",
          padding: "22px 0",
          borderTop: "1px solid var(--line)",
          borderBottom: "1px solid var(--line)",
          flexWrap: "wrap",
        }}
      >
        <div className="stack gap-8" style={{ maxWidth: "52ch" }}>
          <div className="row gap-8">
            <span className="pill pill-grad">{active.label}</span>
            <span className="small">{active.hint}</span>
          </div>
          <p style={{ margin: 0, fontSize: 19, lineHeight: 1.5, letterSpacing: "-0.01em" }}>
            “{LINES[active.id]}”
          </p>
        </div>

        <div className="row gap-12">
          <button className="play" onClick={play} aria-label="Play emotion sample">
            <Icon name={playing ? "pause" : "play"} size={16} />
          </button>
          <div style={{ width: 150 }}>
            <Waveform playing={playing} seed={active.id.length * 13 + 3} bars_count={32} />
          </div>
        </div>
      </div>

      <p className="small" style={{ margin: "18px 0 0" }}>
        Ek hi line, barah emotions. Delivery ko script ke andar se control kijiye — dobara
        record karne ki zaroorat nahi.
      </p>
    </div>
  );
}
