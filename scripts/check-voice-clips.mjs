#!/usr/bin/env node
/**
 * Check the Wildwork demo voice clips against the current voice policy and
 * scripted lines.
 *
 * The public demo ships 85 pre-rendered Kokoro-82M MP3 clips (17 clips × 5
 * library voices) under public/audio/voices. This script loads the same
 * modules the demo uses, then verifies every clip exists, has valid MP3
 * frames, carries the expected ID3 tags, and matches the current transcript
 * and voice-settings fingerprints.
 *
 * The render format and engine pins below mirror scripts/regenerate-voice-audio.ts
 * and services/media-worker/src/voices.ts in the GWG platform repository.
 * Update both when the generator settings change, then regenerate the clips.
 *
 * Run from the repository root:
 *   npm run check:voice
 *   node scripts/check-voice-clips.mjs --verbose
 */
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const VOICE_DIR = join(ROOT, "public", "audio", "voices");

/** Render settings used for the shipped voice clips (mirror of VOICE_AUDIO_FORMAT). */
const VOICE_AUDIO_FORMAT = {
  engine: "kokoro-onnx/kokoro-v1.0",
  pipeline: "kokoro-tts/voice-demo-loudnorm/v1",
  headSilenceSeconds: 0.12,
  tailSilenceSeconds: 0.28,
  sentencePauseSeconds: 0.34,
  clausePauseSeconds: 0.14,
  loudnessLufs: -16,
  truePeakDb: -2,
  codec: "libmp3lame",
  bitrateKbps: 64,
  sampleRate: 24_000,
  channels: 1,
};

/** Pinned engine values used by the voice-settings fingerprint (mirror of VOICE_ENGINE). */
const VOICE_ENGINE = {
  runtime: "kokoro-onnx==0.6.1",
  model: "Kokoro-82M",
  modelSha256: "7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5",
  voicesSha256: "bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d",
};

const VOICE_AUDIO_TAG_KEYS = {
  clip: "GWG_CLIP",
  voice: "GWG_VOICE",
  engine: "GWG_ENGINE",
  durationMs: "GWG_DURATION_MS",
  transcript: "GWG_TRANSCRIPT_SHA256",
  settings: "GWG_SETTINGS_SHA256",
};

const MP3_DURATION_TOLERANCE_MS = 250;
const MIN_CLIP_BYTES = 20_000;
const MPEG1_LAYER3_KBPS = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
const MPEG2_LAYER3_KBPS = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];
const SAMPLE_RATES = {
  3: [44_100, 48_000, 32_000],
  2: [22_050, 24_000, 16_000],
  0: [11_025, 12_000, 8_000],
};

function sha256Hex(value) {
  return createHash("sha256").update(value).digest("hex");
}

function normalizeSpeechText(text) {
  return text.replace(/\s+/g, " ").trim();
}

/** Fingerprint of the engine, model files and one library voice profile. */
function settingsFingerprint(profile) {
  return sha256Hex(
    JSON.stringify({
      ...VOICE_AUDIO_FORMAT,
      engineRuntime: VOICE_ENGINE.runtime,
      engineModel: VOICE_ENGINE.model,
      modelSha256: VOICE_ENGINE.modelSha256,
      voicesSha256: VOICE_ENGINE.voicesSha256,
      voice: profile.engineVoice,
      lang: profile.lang,
      speed: profile.speed,
    }),
  );
}

function syncSafeSize(bytes, offset) {
  return (
    ((bytes[offset] & 0x7f) << 21) |
    ((bytes[offset + 1] & 0x7f) << 14) |
    ((bytes[offset + 2] & 0x7f) << 7) |
    (bytes[offset + 3] & 0x7f)
  );
}

/** Read the ID3v2.3/2.4 user text (TXXX) tags from an MP3 file. */
function readId3UserText(buffer) {
  const bytes = Buffer.from(buffer);
  const tags = {};
  if (bytes.length < 10 || bytes.toString("ascii", 0, 3) !== "ID3") return tags;
  const version = bytes[3];
  if (version !== 3 && version !== 4) return tags;
  const end = Math.min(bytes.length, 10 + syncSafeSize(bytes, 6));
  let offset = 10;
  while (offset + 10 <= end) {
    const id = bytes.toString("ascii", offset, offset + 4);
    if (!/^[A-Z0-9]{4}$/.test(id)) break;
    const size = version === 4 ? syncSafeSize(bytes, offset + 4) : bytes.readUInt32BE(offset + 4);
    if (size <= 0 || offset + 10 + size > end) break;
    const body = bytes.subarray(offset + 10, offset + 10 + size);
    if (id === "TXXX" && (body[0] === 0 || body[0] === 3)) {
      const separator = body.indexOf(0, 1);
      if (separator > 1) {
        const encoding = body[0] === 3 ? "utf8" : "latin1";
        const name = body.subarray(1, separator).toString(encoding);
        const rawEnd = body.indexOf(0, separator + 1);
        const valueEnd = rawEnd < 0 ? body.length : rawEnd;
        tags[name] = body.subarray(separator + 1, valueEnd).toString(encoding);
      }
    }
    offset += 10 + size;
  }
  return tags;
}

/** Walk every MPEG frame so truncated files and trailing junk fail the check. */
function analyzeMp3(buffer) {
  const bytes = Buffer.from(buffer);
  const problems = [];
  let offset = 0;
  if (bytes.length >= 10 && bytes.toString("ascii", 0, 3) === "ID3") {
    offset = 10 + syncSafeSize(bytes, 6);
    if (offset > bytes.length) return { ok: false, problems: ["ID3 tag is truncated"], frames: 0, durationMs: 0 };
  }
  let frames = 0;
  let durationMs = 0;
  let bitrateKbps = 0;
  let sampleRate = 0;
  let channelMode = -1;
  while (offset < bytes.length) {
    if (bytes.length - offset >= 128 && bytes.toString("ascii", offset, offset + 3) === "TAG") {
      offset = bytes.length; // ID3v1 trailer
      break;
    }
    if (offset + 4 > bytes.length || bytes[offset] !== 0xff || (bytes[offset + 1] & 0xe0) !== 0xe0) {
      problems.push(`invalid MP3 frame at byte ${offset}`);
      break;
    }
    const versionBits = (bytes[offset + 1] >> 3) & 0x03;
    const layerBits = (bytes[offset + 1] >> 1) & 0x03;
    const bitrateIndex = (bytes[offset + 2] >> 4) & 0x0f;
    const rateIndex = (bytes[offset + 2] >> 2) & 0x03;
    const padding = (bytes[offset + 2] >> 1) & 0x01;
    const mode = (bytes[offset + 3] >> 6) & 0x03;
    const rates = SAMPLE_RATES[versionBits];
    if (layerBits !== 1 || !rates || bitrateIndex === 0 || bitrateIndex >= 15 || rateIndex === 3) {
      problems.push(`invalid MP3 frame header at byte ${offset}`);
      break;
    }
    const mpeg1 = versionBits === 3;
    const kbps = (mpeg1 ? MPEG1_LAYER3_KBPS : MPEG2_LAYER3_KBPS)[bitrateIndex];
    const rate = rates[rateIndex];
    const samplesPerFrame = mpeg1 ? 1152 : 576;
    const frameBytes = Math.floor((samplesPerFrame / 8) * ((kbps * 1000) / rate)) + padding;
    if (frameBytes < 4 || offset + frameBytes > bytes.length) {
      problems.push(`MP3 frame at byte ${offset} is truncated`);
      break;
    }
    if (frames === 0) {
      bitrateKbps = kbps;
      sampleRate = rate;
      channelMode = mode;
    } else if (kbps !== bitrateKbps || rate !== sampleRate || mode !== channelMode) {
      problems.push(`inconsistent MP3 frame at byte ${offset}`);
      break;
    }
    durationMs += (samplesPerFrame * 1000) / rate;
    frames += 1;
    offset += frameBytes;
  }
  if (frames === 0) problems.push("MP3 has no audio frames");
  if (problems.length === 0) {
    if (bitrateKbps !== VOICE_AUDIO_FORMAT.bitrateKbps) {
      problems.push(`bitrate is ${bitrateKbps} kbps, expected ${VOICE_AUDIO_FORMAT.bitrateKbps}`);
    }
    if (sampleRate !== VOICE_AUDIO_FORMAT.sampleRate) {
      problems.push(`sample rate is ${sampleRate} Hz, expected ${VOICE_AUDIO_FORMAT.sampleRate}`);
    }
    const channels = channelMode === 3 ? 1 : 2;
    if (channels !== VOICE_AUDIO_FORMAT.channels) {
      problems.push(`audio has ${channels} channel(s), expected ${VOICE_AUDIO_FORMAT.channels}`);
    }
  }
  return { ok: problems.length === 0, problems, frames, durationMs: Math.round(durationMs) };
}

/** Return the drift problems for one shipped clip; an empty list means current. */
function checkClipBytes(input) {
  const problems = [];
  if (input.bytes.length < MIN_CLIP_BYTES) {
    problems.push(`file is ${input.bytes.length} bytes, expected at least ${MIN_CLIP_BYTES}`);
  }
  const tags = readId3UserText(input.bytes);
  const keys = VOICE_AUDIO_TAG_KEYS;
  if (tags[keys.clip] !== input.clip) {
    problems.push(`clip tag is ${tags[keys.clip] ?? "missing"}, expected ${input.clip}`);
  }
  if (tags[keys.voice] !== input.profile.id) {
    problems.push(`voice tag is ${tags[keys.voice] ?? "missing"}, expected ${input.profile.id}`);
  }
  if (tags[keys.engine] !== VOICE_AUDIO_FORMAT.engine) {
    problems.push(`engine tag is ${tags[keys.engine] ?? "missing"}, expected ${VOICE_AUDIO_FORMAT.engine}`);
  }
  const transcriptSha = sha256Hex(normalizeSpeechText(input.transcript));
  if (tags[keys.transcript] !== transcriptSha) {
    problems.push("transcript fingerprint does not match the current script line");
  }
  if (tags[keys.settings] !== settingsFingerprint(input.profile)) {
    problems.push("voice-settings fingerprint does not match the current voice profile");
  }
  const mp3 = analyzeMp3(input.bytes);
  if (!mp3.ok) {
    problems.push(...mp3.problems);
  } else {
    const durationMs = Number(tags[keys.durationMs]);
    if (!Number.isFinite(durationMs) || durationMs <= 0) {
      problems.push("duration tag is missing");
    } else if (Math.abs(mp3.durationMs - durationMs) > MP3_DURATION_TOLERANCE_MS) {
      problems.push(`MP3 duration is ${mp3.durationMs} ms, tag says ${durationMs} ms`);
    }
  }
  return problems;
}

function displayPath(absolute) {
  return relative(ROOT, absolute).split("\\").join("/");
}

/** Load the demo's own voice policy and dialogue modules through Vite. */
async function loadModules() {
  const server = await createServer({
    configFile: false,
    root: ROOT,
    server: { middlewareMode: true },
    appType: "custom",
    logLevel: "silent",
    optimizeDeps: { noDiscovery: true },
  });
  try {
    const policy = await server.ssrLoadModule("/src/convex/workerVoicePolicy.ts");
    const dialogue = await server.ssrLoadModule("/src/lib/workerVoiceDialogue.ts");
    return { policy, dialogue };
  } finally {
    await server.close();
  }
}

async function main() {
  const args = process.argv.slice(2);
  const verbose = args.includes("--verbose");
  if (args.some((arg) => arg !== "--verbose")) {
    console.error("Usage: node scripts/check-voice-clips.mjs [--verbose]");
    process.exitCode = 2;
    return;
  }

  const { policy, dialogue } = await loadModules();
  const library = policy.WORKER_VOICES.filter((voice) => voice.kind === "library");
  if (library.length === 0) throw new Error("No library voices found in workerVoicePolicy.");
  const targets = [];
  const problems = [];
  for (const voice of library) {
    for (const clip of dialogue.WORKER_VOICE_CLIP_IDS) {
      const relativePath = dialogue.workerVoiceFile(clip, voice.id);
      if (!relativePath || !relativePath.startsWith("audio/voices/") || relativePath.includes("..")) {
        throw new Error(`Voice clip ${clip}-${voice.id} points outside audio/voices: ${relativePath}`);
      }
      targets.push({
        clip,
        voiceId: voice.id,
        relativePath,
        absolute: join(ROOT, "public", relativePath),
        transcript: dialogue.workerVoiceClipText(clip),
      });
    }
  }

  for (const target of targets) {
    const display = displayPath(target.absolute);
    if (!existsSync(target.absolute)) {
      problems.push(`MISSING ${display}`);
      console.error(`MISSING ${display}`);
      continue;
    }
    const found = checkClipBytes({
      clip: target.clip,
      profile: library.find((voice) => voice.id === target.voiceId),
      transcript: target.transcript,
      bytes: readFileSync(target.absolute),
    });
    if (found.length > 0) {
      problems.push(`${display}: ${found.join("; ")}`);
      console.error(`STALE   ${display}: ${found.join("; ")}`);
    } else if (verbose) {
      console.log(`CURRENT ${display}`);
    }
  }

  const expected = new Set(targets.map((target) => target.relativePath.split("/").pop()));
  const actual = existsSync(VOICE_DIR)
    ? readdirSync(VOICE_DIR)
        .filter((name) => name.endsWith(".mp3"))
        .sort()
    : [];
  for (const name of actual) {
    if (!expected.has(name)) {
      const display = displayPath(join(VOICE_DIR, name));
      problems.push(`EXTRA   ${display}: no script line uses this file`);
      console.error(`EXTRA   ${display}: no script line uses this file`);
    }
  }

  if (problems.length > 0) {
    console.error(`${problems.length} voice clip problem(s) in ${targets.length} expected clips.`);
    process.exitCode = 1;
    return;
  }
  console.log(`Voice clips are current (${targets.length} files).`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
