"use client";

import { useRef, useState } from "react";
import AppShell from "@/components/AppShell";
import Icon from "@/components/Icon";
import Waveform from "@/components/Waveform";
import { speak, stopSpeaking } from "@/lib/tts";

const STEPS = ["Sample", "Consent", "Name", "Train"];

const CLONES = [
  { id: "c1", name: "Brand voice — Hindi", lang: "Hindi", status: "Ready", quality: 96, used: "12 renders" },
  { id: "c2", name: "Ritika (owner)", lang: "Hinglish", status: "Ready", quality: 91, used: "4 renders" },
];

export default function ClonePage() {
  const [step, setStep] = useState(0);
  const [file, setFile] = useState(null);
  const [over, setOver] = useState(false);
  const [consent, setConsent] = useState(false);
  const [rights, setRights] = useState(false);
  const [name, setName] = useState("");
  const [progress, setProgress] = useState(0);
  const [training, setTraining] = useState(false);
  const [playing, setPlaying] = useState(null);
  const timer = useRef(null);
  const inputRef = useRef(null);

  function pick(f) {
    if (!f) return;
    setFile({ name: f.name, size: (f.size / 1024 / 1024).toFixed(1) });
    setStep(1);
  }

  function startTraining() {
    setTraining(true);
    setProgress(0);
    timer.current = setInterval(() => {
      setProgress((p) => {
        const next = p + 7;
        if (next >= 100) {
          clearInterval(timer.current);
          setTraining(false);
          return 100;
        }
        return next;
      });
    }, 140);
  }

  const canTrain = consent && rights && name.trim().length > 1 && file;

  return (
    <AppShell
      title="Voice clone"
      subtitle="Ek clean sample se apni awaaz ka reusable asset banaiye. Consent aur usage scope generate karne se pehle confirm hota hai."
      action={
        <span className="pill" style={{ height: 30 }}>
          <Icon name="shield" size={13} /> Consent-first
        </span>
      }
    >
      <div className="stepper">
        {STEPS.map((s, i) => (
          <span key={s} className={`step-pill ${i < step ? "done" : ""} ${i === step ? "active" : ""}`}>
            <b>{i < step ? "✓" : i + 1}</b>
            {s}
          </span>
        ))}
      </div>

      <div className="studio-grid">
        <div className="stack gap-16">
          {/* step 0/1 — sample */}
          <div className="card stack gap-16">
            <div>
              <b style={{ fontSize: 14.5 }}>1. Reference sample</b>
              <p className="small" style={{ margin: "6px 0 0" }}>
                30 second se 3 minute tak ka clean audio. Shor, music aur echo ke bina.
                WAV ya MP3, 25 MB tak.
              </p>
            </div>

            <div
              className={`dropzone ${over ? "over" : ""}`}
              onClick={() => inputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setOver(true);
              }}
              onDragLeave={() => setOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setOver(false);
                pick(e.dataTransfer.files?.[0]);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
            >
              <Icon name="upload" size={22} style={{ color: "var(--brand-soft)" }} />
              <b style={{ fontSize: 14 }}>{file ? file.name : "Audio file drop kijiye ya click kariye"}</b>
              <span className="small" style={{ fontSize: 12 }}>
                {file ? `${file.size} MB · ready to process` : "MP3, WAV, M4A · max 25 MB"}
              </span>
              <input
                ref={inputRef}
                type="file"
                accept="audio/*"
                hidden
                onChange={(e) => pick(e.target.files?.[0])}
              />
            </div>

            <div className="row gap-8" style={{ flexWrap: "wrap" }}>
              <button className="btn btn-sm" onClick={() => inputRef.current?.click()}>
                <Icon name="mic" size={14} /> Record in browser
              </button>
              <button
                className="btn btn-sm"
                onClick={() => {
                  const ok = speak(
                    "Yeh sample hai. Isme awaaz clear honi chahiye, bina music ke.",
                    { lang: "hi-IN", onEnd: () => setPlaying(null) }
                  );
                  setPlaying(ok ? "sample" : null);
                }}
              >
                <Icon name={playing === "sample" ? "pause" : "play"} size={14} /> Sample suniye
              </button>
            </div>
          </div>

          {/* step 1 — consent */}
          <div className="card stack gap-14">
            <div>
              <b style={{ fontSize: 14.5 }}>2. Consent aur usage scope</b>
              <p className="small" style={{ margin: "6px 0 0" }}>
                Voice clone sirf tab banega jab aap owner hain ya aapke paas likhit permission
                hai. Ye record aapke account me save rehta hai.
              </p>
            </div>

            <label className="check">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <span>
                Main confirm karta/karti hoon ki yeh awaaz meri hai, ya jiski hai unki likhit
                permission hai.
              </span>
            </label>

            <label className="check">
              <input type="checkbox" checked={rights} onChange={(e) => setRights(e.target.checked)} />
              <span>
                Main samajhta hoon ki clone ka use ads, client work aur monetised content me
                ho sakta hai — plan ki limits ke andar.
              </span>
            </label>

            <div className="field">
              <label htmlFor="cname">Clone ka naam</label>
              <input
                id="cname"
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jaise: Brand voice — Hindi"
              />
            </div>
          </div>

          {/* step 3 — train */}
          <div className="card stack gap-12">
            <div className="row" style={{ justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
              <div>
                <b style={{ fontSize: 14.5 }}>3. Train clone</b>
                <p className="small" style={{ margin: "6px 0 0" }}>
                  Training me 30–60 second lagte hain. Ready hone par notification milega.
                </p>
              </div>
              <button className="btn btn-primary" onClick={startTraining} disabled={!canTrain || training}>
                <Icon name="spark" size={15} />
                {training ? `Training ${Math.min(progress, 100)}%` : "Start training"}
              </button>
            </div>

            {training && (
              <div className="progress">
                <i style={{ width: `${Math.min(progress, 100)}%` }} />
              </div>
            )}

            {!canTrain && !training && (
              <p className="small" style={{ margin: 0, color: "var(--muted-2)" }}>
                Sample, dono consent checks aur naam — teeno zaroori hain.
              </p>
            )}
          </div>
        </div>

        {/* ------------------------------------------------------- side */}
        <div className="stack gap-16">
          <div className="card stack gap-12">
            <b style={{ fontSize: 14 }}>Mere clones</b>
            {CLONES.map((c) => (
              <div key={c.id} className="result" style={{ padding: 12 }}>
                <div className="voice-avatar" style={{ width: 34, height: 34, fontSize: 13 }}>
                  {c.name[0]}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="result-title" style={{ fontSize: 13.5 }}>{c.name}</div>
                  <div className="result-meta">
                    {c.lang} · {c.used} · quality {c.quality}%
                  </div>
                </div>
                <span className="pill pill-green" style={{ height: 22, fontSize: 10.5 }}>
                  {c.status}
                </span>
              </div>
            ))}
            <p className="small" style={{ margin: 0, color: "var(--muted-2)", fontSize: 12 }}>
              Creator plan: 15 clones · Studio: 25 · Enterprise: 50
            </p>
          </div>

          <div className="card stack gap-12">
            <b style={{ fontSize: 14 }}>Recording tips</b>
            {[
              "Shaant kamre me record kijiye, AC ki awaaz bhi band.",
              "Mic se ek haath ki doori rakhiye.",
              "Do minute ki normal baat-cheet kaafi hai — drama nahi chahiye.",
              "Ek hi language me record kijiye, warna clone mixed ho jaayega.",
            ].map((t) => (
              <div className="row gap-8" key={t} style={{ fontSize: 13, color: "var(--text-soft)" }}>
                <Icon name="check" size={13} style={{ color: "var(--green)", flex: "0 0 auto", marginTop: 3 }} />
                {t}
              </div>
            ))}
          </div>

          <div className="card stack gap-10" style={{ background: "var(--grad-soft)", borderColor: "rgba(164,139,255,0.3)" }}>
            <b style={{ fontSize: 14 }}>Quality score</b>
            <div className="row gap-12">
              <Waveform playing seed={19} bars_count={26} height={28} />
            </div>
            <p className="small" style={{ margin: 0, color: "var(--text-soft)" }}>
              Score 85% se neeche ho to sample dobara record kijiye — background noise clone
              ki quality kharab karta hai.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
