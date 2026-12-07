import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "KEYFRAME-LOCK: same Milo, voices, look every scene.",
  "Tools: Midjourney v6.1→Runway Gen-4 I2V→ElevenLabs→Suno→CapCut.",
  "Template:[MILO]+action+light+cam+seed7301+ref0.9+neg'no text/morph/limbs'.",
  "1)CHAR: 4-view sheet 'Milo, small orange tabby, big green eyes, blue knitted scarf.' Seed7301 each still; Ref0.9+verbatim. Chain S1last=S2first,S2last=S3first.",
  "2)SOUND: Milo VoiceA 'warm soft meow', friends VoiceB 'tiny chirps' (same ElevenLabs IDs). Rain-18dB S1/2, patter-14dB S3, chime S2. Piano C76bpm 4-bar sparse→full. -14LUFS.",
  "3)QUAL:9:16 1080x1920 24fps 5s Motion4/10. Cam push-in/tilt-up/pull-back. Always:'Pixar-style 3D, soft warm lighting, clean fur, smooth motion, no text/morph.'",
  "Run:sheet→still→animate→chain→sound→export H.264 12Mbps.",
  "S1:[MILO] walks alone, gentle rain, unlit lantern by paw.",
  "S2:[MILO] lantern glows gold, rain to sparkles, looks up.",
  "S3:[MILO] under big umbrella, friends share warm light.",
  "Gate:frame1=sheet eyes/scarf/fur else redo still. Vary action/light/cam only.",
];

const text = lines.join("\n");
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry length ${text.length} outside 1-1000`);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", text, "utf8");
}

console.log(text.length);
