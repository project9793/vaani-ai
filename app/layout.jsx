import "./globals.css";

export const metadata = {
  title: "Vaani AI — Human-sounding AI voiceovers in 23 Indian languages",
  description:
    "Turn any script into natural, emotion-rich speech in 23 Indian languages. 200+ lifelike voices, voice cloning, emotion tags and one-time pricing.",
  keywords: [
    "Indian text to speech",
    "Hindi AI voice",
    "AI voiceover India",
    "voice cloning",
    "Tamil text to speech",
  ],
  openGraph: {
    title: "Vaani AI — Human-sounding AI voiceovers",
    description:
      "200+ lifelike Indian voices, 23 languages, emotion tags and voice cloning. Pay once, use for life.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#06060a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
