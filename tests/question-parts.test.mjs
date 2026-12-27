import test from "node:test";
import assert from "node:assert/strict";
import { parseQuestionParts, studyIndex, decodeStudyIndex } from "../src/lib/question-parts.ts";

test("extracts numbered parts and their marks and answers", () => {
  const result = parseQuestionParts(
    "1a. Describe management. (10marks) 1b. Highlight its functions. (5marks)",
    "1a. Management is a process. 1b. Its functions include planning.",
  );
  assert.deepEqual(result.parts.map(p => [p.label, p.prompt, p.marks, p.answer]), [
    ["a", "Describe management.", 10, "Management is a process."],
    ["b", "Highlight its functions.", 5, "Its functions include planning."],
  ]);
  assert.deepEqual(parseQuestionParts("1a. Describe leadership. 10marks 1b. Give examples. 5 marks")
    .parts.map(p => [p.prompt, p.marks]), [["Describe leadership.", 10], ["Give examples.", 5]]);
});

test("handles parenthesized and roman parts", () => {
  assert.deepEqual(parseQuestionParts("1. (a) Define osmosis [10 marks] (b) Give examples [5 marks]").parts
    .map(p => [p.label, p.marks]), [["a", 10], ["b", 5]]);
  assert.deepEqual(parseQuestionParts("(i) Explain gravity (4 marks) (ii) State laws (6 marks)").parts
    .map(p => [p.label, p.marks]), [["i", 4], ["ii", 6]]);
  assert.deepEqual(parseQuestionParts("Question 1(a) Define an idea. (b) Explain it.")
    .parts.map(p => p.prompt), ["Define an idea.", "Explain it."]);
});

test("keeps an unsplit answer intact and never invents marks", () => {
  const result = parseQuestionParts("1a. Define data. 1b. Explain information.", "A combined answer.");
  assert.equal(result.parts[1].answer, "A combined answer.");
  assert.equal(result.parts[1].answerShared, true);
  assert.equal(result.parts[1].marks, 0);
  assert.deepEqual(parseQuestionParts("Explain management (10 marks)", "Answer"), {
    prompt: "Explain management", answer: "Answer", marks: 10,
  });
});

test("preserves old indexes and round-trips later parts", () => {
  assert.equal(studyIndex(4, 0), 4);
  assert.deepEqual(decodeStudyIndex(studyIndex(4, 1)), { index: 4, part: 1 });
  assert.deepEqual(decodeStudyIndex(studyIndex(12, 3)), { index: 12, part: 3 });
});
