// ---------------------------------------------------------------------------
// Vaani AI — demo data
// Everything here is what a real API would return. Swap the `lib/api.js`
// functions for your backend and the UI keeps working unchanged.
// ---------------------------------------------------------------------------

export const LANGUAGES = [
  { code: "hi-IN", name: "Hindi", native: "हिन्दी", voices: 46 },
  { code: "en-IN", name: "English", native: "English", voices: 52 },
  { code: "hinglish", name: "Hinglish", native: "Hinglish", voices: 18 },
  { code: "bn-IN", name: "Bengali", native: "বাংলা", voices: 16 },
  { code: "mr-IN", name: "Marathi", native: "मराठी", voices: 14 },
  { code: "te-IN", name: "Telugu", native: "తెలుగు", voices: 13 },
  { code: "ta-IN", name: "Tamil", native: "தமிழ்", voices: 15 },
  { code: "gu-IN", name: "Gujarati", native: "ગુજરાતી", voices: 11 },
  { code: "kn-IN", name: "Kannada", native: "ಕನ್ನಡ", voices: 10 },
  { code: "ml-IN", name: "Malayalam", native: "മലയാളം", voices: 10 },
  { code: "pa-IN", name: "Punjabi", native: "ਪੰਜਾਬੀ", voices: 12 },
  { code: "or-IN", name: "Odia", native: "ଓଡ଼ିଆ", voices: 8 },
  { code: "as-IN", name: "Assamese", native: "অসমীয়া", voices: 7 },
  { code: "ur-IN", name: "Urdu", native: "اردو", voices: 9 },
  { code: "ne-IN", name: "Nepali", native: "नेपाली", voices: 6 },
  { code: "sa-IN", name: "Sanskrit", native: "संस्कृतम्", voices: 4 },
  { code: "kok-IN", name: "Konkani", native: "कोंकणी", voices: 4 },
  { code: "mai-IN", name: "Maithili", native: "मैथिली", voices: 5 },
  { code: "sd-IN", name: "Sindhi", native: "سنڌي", voices: 4 },
  { code: "doi-IN", name: "Dogri", native: "डोगरी", voices: 3 },
  { code: "mni-IN", name: "Manipuri", native: "ꯃꯤꯇꯩ", voices: 3 },
  { code: "brx-IN", name: "Bodo", native: "बड़ो", voices: 3 },
  { code: "sat-IN", name: "Santali", native: "ᱥᱟᱱᱛᱟᱲᱤ", voices: 3 },
  { code: "ks-IN", name: "Kashmiri", native: "کٲشُر", voices: 3 },
];

export const EMOTIONS = [
  { id: "neutral", label: "Neutral", hint: "Even, clear delivery." },
  { id: "cheerful", label: "Cheerful", hint: "Bright, smiling, upbeat." },
  { id: "warm", label: "Warm", hint: "Soft, friendly and close." },
  { id: "assertive", label: "Assertive", hint: "Firm, confident, direct." },
  { id: "energetic", label: "Energetic", hint: "Fast, punchy reel energy." },
  { id: "calm", label: "Calm", hint: "Slow, grounded, reassuring." },
  { id: "sad", label: "Sad", hint: "Heavy, low and slow." },
  { id: "angry", label: "Angry", hint: "Sharp, intense, forceful." },
  { id: "fearful", label: "Fearful", hint: "Tense, hesitant breath." },
  { id: "surprised", label: "Surprised", hint: "Lifted, wide-eyed." },
  { id: "terrified", label: "Terrified", hint: "Shaken, fast, horror." },
  { id: "relaxed", label: "Relaxed", hint: "Casual, easy, unhurried." },
];

export const VOICES = [
  { id: "v-bunty", name: "Bunty", gender: "Male", lang: "Hindi", tag: "Reel king", desc: "Punchy, crisp delivery built for 30-second reels.", featured: true },
  { id: "v-geeta", name: "Geeta", gender: "Female", lang: "Hindi", tag: "Narrator", desc: "Steady Hindi narration for stories and explainers.", featured: true },
  { id: "v-anika", name: "Anika", gender: "Female", lang: "Hindi", tag: "Sales", desc: "Outbound sales calls, naturally warm and persuasive.", featured: true },
  { id: "v-marcus", name: "Marcus", gender: "Male", lang: "English", tag: "Announcer", desc: "Confident announcer voice for promos and intros.", featured: true },
  { id: "v-muskaan", name: "Muskaan", gender: "Female", lang: "Hindi", tag: "Friendly", desc: "Friendly, calm and inviting — great for explainers.", featured: false },
  { id: "v-arjun", name: "Arjun", gender: "Male", lang: "Hindi", tag: "Documentary", desc: "Deep, measured documentary narration.", featured: false },
  { id: "v-kalyani", name: "Kalyani", gender: "Female", lang: "Marathi", tag: "Storyteller", desc: "Modulated Marathi storytelling with natural pauses.", featured: false },
  { id: "v-meera", name: "Meera", gender: "Female", lang: "Tamil", tag: "Narrator", desc: "Clean Tamil narration with native pronunciation.", featured: false },
  { id: "v-ravi", name: "Ravi", gender: "Male", lang: "Telugu", tag: "News", desc: "Crisp Telugu news-reader cadence.", featured: false },
  { id: "v-zoya", name: "Zoya", gender: "Female", lang: "Urdu", tag: "Poetry", desc: "Lyrical Urdu delivery for shayari and ghazals.", featured: false },
  { id: "v-shardul", name: "Shardul", gender: "Male", lang: "Hindi", tag: "Horror", desc: "Deep horror storyteller, slow and unsettling.", featured: false },
  { id: "v-sunny", name: "Sunny", gender: "Male", lang: "Hindi", tag: "Kids", desc: "Bubbly children's narrator, bright and playful.", featured: false },
  { id: "v-ishaan", name: "Ishaan", gender: "Male", lang: "Bengali", tag: "Ad read", desc: "Confident Bengali ad-read with clean diction.", featured: false },
  { id: "v-nandini", name: "Nandini", gender: "Female", lang: "Kannada", tag: "Tutorial", desc: "Patient Kannada tutorial voice for courses.", featured: false },
  { id: "v-dev", name: "Dev", gender: "Male", lang: "Gujarati", tag: "Business", desc: "Corporate Gujarati voice for presentations.", featured: false },
  { id: "v-amelia", name: "Amelia", gender: "Female", lang: "English", tag: "Global", desc: "Neutral global English for international reach.", featured: false },
];

export const PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: 299,
    mrp: 2999,
    chars: "30,000",
    charsNum: 30000,
    blurb: "For creators publishing a few videos a month.",
    features: [
      { label: "Vaani V1 voice model", on: true },
      { label: "Full voice library", on: true },
      { label: "23 Indian languages", on: true },
      { label: "Text to speech + speech to text", on: true },
      { label: "Commercial use", on: true },
      { label: "Voice cloning", on: false },
      { label: "Vaani V2 emotion engine", on: false },
      { label: "Voice design", on: false },
    ],
  },
  {
    id: "creator",
    name: "Creator",
    price: 1499,
    mrp: 14999,
    chars: "150,000",
    charsNum: 150000,
    blurb: "For daily uploads, shorts and client work.",
    popular: true,
    features: [
      { label: "Vaani V2 emotion engine", on: true },
      { label: "15 instant voice clones", on: true },
      { label: "Emotion tags + auto-tagging", on: true },
      { label: "23 Indian languages", on: true },
      { label: "High-quality voiceover", on: true },
      { label: "Speech to text included", on: true },
      { label: "Priority support", on: true },
      { label: "Multi-speaker scripts", on: false },
    ],
  },
  {
    id: "studio",
    name: "Studio",
    price: 2499,
    mrp: 24999,
    chars: "300,000",
    charsNum: 300000,
    blurb: "For teams running multiple channels and brands.",
    features: [
      { label: "Everything in Creator", on: true },
      { label: "25 instant voice clones", on: true },
      { label: "Voice design — 1 creation (3 voices)", on: true },
      { label: "Multi-speaker scripts", on: true },
      { label: "300,000 characters / month", on: true },
      { label: "Team seats — 3", on: true },
      { label: "API access", on: false },
      { label: "Dedicated manager", on: false },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 7999,
    mrp: 79999,
    chars: "1,000,000",
    charsNum: 1000000,
    blurb: "For agencies and product teams at scale.",
    features: [
      { label: "Everything in Studio", on: true },
      { label: "50 instant voice clones", on: true },
      { label: "Voice design — 5 creations", on: true },
      { label: "1,000,000 characters / month", on: true },
      { label: "REST API + webhooks", on: true },
      { label: "Team seats — 10", on: true },
      { label: "Priority queue", on: true },
      { label: "Dedicated success manager", on: true },
    ],
  },
];

export const FEATURES = [
  { icon: "mic", title: "200+ lifelike voices", body: "Studio-grade Indian voices across every age, tone and pace — ready in one click." },
  { icon: "globe", title: "23 Indian languages", body: "Native pronunciation in every major Indian language, plus English and Hinglish." },
  { icon: "spark", title: "Emotion tags", body: "Direct delivery inside the script — angry, warm, terrified — without re-recording." },
  { icon: "sliders", title: "Pitch, speed & style", body: "Fine-tune every render until it sounds exactly the way you imagined it." },
  { icon: "clone", title: "Voice clone", body: "Clone a voice you own or have permission for, then reuse it across every script." },
  { icon: "wand", title: "Voice design", body: "Describe a voice in words. Get three original voices to compare and keep." },
  { icon: "wave", title: "Speech to text", body: "Turn any audio into an editable transcript using your plan minutes." },
  { icon: "download", title: "Export to MP3", body: "Drop finished audio straight into Premiere, Final Cut or DaVinci." },
  { icon: "shield", title: "Commercial use", body: "Use your audio in ads, client work and monetised videos, as your plan allows." },
];

export const FAQS = [
  { q: "Kya awaaz bilkul insaan jaisi lagti hai?", a: "Vaani V2 neural engine emotion, breath aur pauses ko model karta hai, isliye output natural lagta hai — robotic nahi. Har voice ka sample generate karne se pehle sun sakte hain." },
  { q: "Kya main apni awaaz clone kar sakta hoon?", a: "Haan. Creator plan se instant voice cloning available hai. Aapko ek clean sample upload karna hota hai, aur consent confirm karna hota hai ki voice aapki hai ya aapke paas likhit permission hai." },
  { q: "Kya payment ek baar ka hai?", a: "Haan — lifetime access, koi subscription nahi. Har plan me monthly character allowance hoti hai; plan ke hisaab se features unlock hote hain." },
  { q: "Commercial use allowed hai?", a: "Starter plan se hi commercial use allowed hai — client work, ads, monetised YouTube videos. Enterprise plan me API aur team seats bhi milte hain." },
  { q: "Mera data kaise store hota hai?", a: "Scripts aur generated audio aapke account me private rehte hain. Voice clones consent ke bina create nahi kiye ja sakte, aur aap kabhi bhi clone delete kar sakte hain." },
  { q: "Kya mobile se use kar sakta hoon?", a: "Poora studio browser me chalta hai — phone, tablet ya laptop. Koi software install nahi karna padta." },
];

export const TESTIMONIALS = [
  { name: "Ritika Sharma", role: "YouTube creator · 480K subs", quote: "Pehle ek video ka voiceover ₹4,000 aur 3 din leta tha. Ab 40 second me ho jata hai, aur awaaz pehchani nahi jaati." },
  { name: "Aditya Menon", role: "Founder, D2C brand", quote: "Hindi aur Tamil dono me ads banaye. Native pronunciation hai, isliye CTR clearly upar gaya." },
  { name: "Sana Qureshi", role: "Agency owner, Mumbai", quote: "Client revisions ab same-day hote hain. Voice clone se brand ki awaaz consistent rehti hai." },
];
