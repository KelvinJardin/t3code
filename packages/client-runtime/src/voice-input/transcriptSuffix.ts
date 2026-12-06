export const VOICE_TRANSCRIPT_SUFFIX_PRESETS = [
  { value: "", label: "None" },
  { value: ". ", label: "Full stop and space" },
  { value: ".\n", label: "Full stop and new line" },
] as const;

// Speech models usually end sentences themselves, so a suffix never doubles that punctuation.
export function appendTranscriptSuffix(transcript: string, suffix: string): string {
  const punctuation = /^[.!?。！？]+/u.exec(suffix)?.[0] ?? "";
  return punctuation && /[.!?…。！？]$/u.test(transcript)
    ? transcript + suffix.slice(punctuation.length)
    : transcript + suffix;
}

/** Shows a suffix in a single-line field, with each new line as `\n`. */
export function formatTranscriptSuffix(suffix: string): string {
  return suffix.replaceAll("\n", "\\n");
}

export function parseTranscriptSuffix(input: string): string {
  return input.replaceAll("\\n", "\n");
}
