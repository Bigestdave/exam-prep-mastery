export type QuestionPart = {
  label: string;
  prompt: string;
  answer: string;
  marks: number;
  answerShared?: boolean;
};

type Marker = { start: number; end: number; label: string; number?: string };
const romanLabels = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"];
const letters = "abcdefghijklmnopqrstuvwxyz";
const partPattern = /(^|[\s;])(?:(\d+)\s*(?:\(([ivx]+|[a-z])\)|([a-z]))|\(([ivx]+|[a-z])\)|([a-z])(?=[.)]))(?=[.)\]:\s]|$)[.)\]:]?\s*/gi;

function cleanText(text: string) {
  return text.replace(/\r\n/g, "\n").replace(/\*\*/g, "").trim();
}

function markers(text: string): Marker[] {
  const pattern = new RegExp(partPattern.source, "gi");
  return [...text.matchAll(pattern)].map(match => ({
    start: match.index! + match[1].length,
    end: match.index! + match[0].length,
    label: (match[3] || match[4] || match[5] || match[6]).toLowerCase(),
    number: match[2],
  }));
}

function extractMarks(text: string): { prompt: string; marks: number } {
  const pattern = /\(\s*(\d+)\s*marks?\s*\)|\[\s*(\d+)\s*marks?\s*\]|(^|[^a-z0-9])(\d+)\s*marks?\b/gi;
  let marks = 0;
  const prompt = text.replace(pattern, (_match, parenthesized, bracketed, prefix, plain) => {
    marks = Number(parenthesized || bracketed || plain);
    return plain ? prefix : "";
  }).replace(/[ \t]+/g, " ").trim();
  return { prompt, marks };
}

function orderedMarkers(text: string): Marker[] {
  const all = markers(text);
  const first = all.find(m => m.label === "a" || m.label === "i");
  if (!first) return [];
  const following = all.find(m => m.start > first.start && (!first.number || !m.number || m.number === first.number));
  const labels = first.label === "i" && following?.label === "ii" ? romanLabels : [...letters];
  if (first.label !== labels[0]) return [];
  const result = [first];
  for (const marker of all) {
    if (marker.start <= first.start || (first.number && marker.number && marker.number !== first.number)) continue;
    if (marker.label === labels[result.length]) result.push(marker);
  }
  return result.length > 1 ? result : [];
}

export function parseQuestionParts(question: string, answer = ""): {
  prompt: string; answer: string; marks: number; stem?: string; parts?: QuestionPart[];
} {
  const text = cleanText(question);
  const found = orderedMarkers(text);
  const plain = (s: string) => s
    .replace(/^\s*question\s+\d+[.)]?\s*/i, "")
    .replace(/^\s*\d+[.)]\s*/, "")
    .trim();
  if (!found.length) return { ...extractMarks(plain(text)), answer };

  const stem = plain(text.slice(0, found[0].start))
    .replace(/^question\s*$/i, "")
    .replace(/^\d+[.)]?\s*$/, "")
    .trim()
    .replace(/[:;]\s*$/, "");
  const answerText = cleanText(answer);
  const answerMarkers = orderedMarkers(answerText);
  const splitAnswers = answerMarkers.length === found.length &&
    answerMarkers.every((m, i) => m.label === found[i].label);
  const parts = found.map((marker, index): QuestionPart => {
    const body = text.slice(marker.end, found[index + 1]?.start ?? text.length).trim();
    const extracted = extractMarks(body);
    const answerMarker = answerMarkers[index];
    const partAnswer = splitAnswers
      ? answerText.slice(answerMarker.end, answerMarkers[index + 1]?.start ?? answerText.length).trim()
      : answer;
    return {
      label: marker.label,
      prompt: [stem, extracted.prompt].filter(Boolean).join("\n\n"),
      answer: partAnswer,
      marks: extracted.marks,
      ...(!splitAnswers && answer ? { answerShared: true } : {}),
    };
  });
  if (!splitAnswers && answerText) {
    return {
      prompt: plain(text),
      answer: answerText,
      marks: parts.reduce((total, part) => total + part.marks, 0),
      stem,
      parts,
    };
  }
  return { prompt: parts[0].prompt, answer: parts[0].answer, marks: parts[0].marks, stem, parts };
}

// Existing progress stores integer question indexes. Reserve a separate range
// for later parts while keeping old first-part bookmarks readable.
const PART_INDEX_BASE = 1_000_000;
const PARTS_PER_QUESTION = 32;
export function studyIndex(index: number, part: number): number {
  return part === 0 ? index : PART_INDEX_BASE + index * PARTS_PER_QUESTION + part;
}
export function decodeStudyIndex(index: number): { index: number; part: number } {
  if (index < PART_INDEX_BASE) return { index, part: 0 };
  const value = index - PART_INDEX_BASE;
  return { index: Math.floor(value / PARTS_PER_QUESTION), part: value % PARTS_PER_QUESTION };
}
