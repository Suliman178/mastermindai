// The two narrator voices a student can pick on the pre-lesson screen.
// IDs are ElevenLabs' stock voices (available on every account / the free tier).

export type VoiceKey = "male" | "female";

export interface Voice {
  id: string;
  name: string;
  label: string;
  description: string;
  emoji: string;
  /** Stable filename slug used for cached audio in Supabase Storage. */
  slug: string;
}

// NOTE: these must be voices the account can actually use. On the ElevenLabs
// free tier the API only allows the premade voices attached to the account
// (GET /v1/voices) — "library" voices like Rachel (21m00Tcm4TlvDq8ikWAM) return
// 402 "paid_plan_required". Adam and Sarah are premade voices available to the
// free tier, so they work as long as the monthly character quota isn't spent.
export const VOICES: Record<VoiceKey, Voice> = {
  male: {
    id: "pNInz6obpgDQGcFmaJgB", // Adam — premade, firm and clear
    name: "Adam",
    label: "Male Voice — Adam",
    description: "Clear & confident",
    emoji: "👨",
    slug: "adam",
  },
  female: {
    id: "EXAVITQu4vr4xnSDxMaL", // Sarah — premade, warm and reassuring
    name: "Sarah",
    label: "Female Voice — Sarah",
    description: "Warm & natural",
    emoji: "👩",
    slug: "sarah",
  },
};

export function getVoice(key: VoiceKey): Voice {
  return VOICES[key];
}

/** Map a voice id back to its key (used when only the id is in hand). */
export function voiceKeyForId(id: string): VoiceKey | null {
  const entry = (Object.entries(VOICES) as [VoiceKey, Voice][]).find(
    ([, v]) => v.id === id,
  );
  return entry ? entry[0] : null;
}
