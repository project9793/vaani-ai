"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import Waveform from "./Waveform";
import { speak, stopSpeaking, isSupported } from "@/lib/tts";

const SAMPLE =
  "Dosto, aaj hum baat karenge us ek cheez ki jo har creator ke paas honi chahiye — apni awaaz. Namaste, main Vaani hoon.";

const DEMO_VOICES = [
  { id: "v-geeta", name: "Geeta", lang: "hi-IN", langLabel: "Hindi · Female" },
  { id: "v-bunty", name: "Bunty", lang: "hi-IN", langLabel: "Hindi · Male" },
  { id: "v-marcus", name: "Marcus", lang: "en-IN", langLabel: "English · Male" },
  { id: "v-meera", name: "Meera", lang: "ta-IN", langLabel: "Tamil · Female" },
];

const LIMIT = 300;

export default function LiveDemo() {
  const [text, setText] = useState(SAMPLE);
  const [voice, setVoice] = useState(DEMO_VOICES[0]);
  const [playing, setPlaying] = useState(false);
  const [state, setState] = useState("idle"); // idle | working | done
  const [progress, setProgress] = useState(0);
  const [supported, setSupported] = useState(true);
  const timer = useRef(null);

  useEffect(() => {
    setSupported(isSupported());
    return () => {
      clearInterval(timer.current);
      stopSpeaking();
    };
  }, []);

  const used = Math.min(text.length, LIMIT);
  const left = LIMIT - used;

  function togglePlay() {
    if (playing) {
      stopSpeaking();
      setPlaying(false);
      return;
    }
    const ok = speak(text, {
      lang: voice.lang,
      rate: 0.95,
      onEnd: () => setPlaying(false),
    });
    setPlaying(ok);
    if (!ok) setPlaying(false);
  }

  function generate() {
    if (!text.trim()) return;
    setState("working");
    setProgress(0);
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer.current);
          setState("done");
          return 100;
        }
        return p + 9;
      });
    }, 90);
  }

  return (
    <div className="demo">
      <div className="demo-inner">
        <div className="demo-head">
          <span className="demo-title">Try it live</span>
          <span className="pill pill-grad">
            <Icon name="bolt" size={13} /> {left} free characters
          </span>
        </div>

        <textarea
          className="ta"
          value={text}
          maxLength={LIMIT}
          onChange={(e) => setText(e.target.value)}
          placeholder="Apni script likhiye…"
          aria-label="Demo script"
        />

        <div className="row" style={{ justifyContent: "space-between" }}>
          <div className="chips">
            {DEMO_VOICES.map((v) => (
              <button
                key={v.id}
                className={`chip ${voice.id === v.id ? "active" : ""}`}
                onClick={() => {
                  setVoice(v);
                  stopSpeaking();
                  setPlaying(false);
                }}
              >
                {v.name}
              </button>
            ))}
          </div>
          <span className="mono" style={{ color: "var(--muted-2)" }}>
            {used}/{LIMIT}
          </span>
        </div>

        <div className="meter">
          <i style={{ width: `${(used / LIMIT) * 100}%` }} />
        </div>

        <div className="row gap-12" style={{ justifyContent: "space-between" }}>
          <button className="play" onClick={togglePlay} aria-label={playing ? "Pause preview" : "Play preview"}>
            <Icon name={playing ? "pause" : "play"} size={16} />
          </button>
          <div style={{ flex: 1, minWidth: 0 }}>
            <Waveform playing={playing} seed={11} />
          </div>
          <span className="small" style={{ whiteSpace: "nowrap" }}>
            {voice.langLabel}
          </span>
        </div>

        {state === "working" && (
          <div className="stack gap-8">
            <div className="progress">
              <i style={{ width: `${Math.min(progress, 100)}%` }} />
            </div>
            <span className="small">Rendering {voice.name}… {Math.min(progress, 100)}%</span>
          </div>
        )}

        {state === "done" && (
          <div className="result" style={{ padding: "12px 14px" }}>
            <span className="play sm" onClick={togglePlay} role="button" tabIndex={0}>
              <Icon name="play" size={13} />
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="result-title">vaani-demo-{voice.name.toLowerCase()}.mp3</div>
              <div className="result-meta">0:0{(Math.max(4, Math.round(text.length / 40)) % 10)} · 44.1 kHz · MP3</div>
            </div>
            <span className="pill pill-green">
              <Icon name="check" size={12} /> Ready
            </span>
          </div>
        )}

        <div className="row gap-8">
          <button className="btn btn-primary btn-block" onClick={generate} disabled={!text.trim() || state === "working"}>
            <Icon name="spark" size={15} />
            {state === "working" ? "Generating…" : "Generate voiceover"}
          </button>
        </div>

        <p className="small" style={{ margin: 0, color: "var(--muted-2)" }}>
          {supported
            ? "Preview uses your browser's speech engine in this demo. Production audio comes from the Vaani V2 model."
            : "Your browser has no speech engine — in production this plays the rendered Vaani audio file."}
        </p>
      </div>
    </div>
  );
}
