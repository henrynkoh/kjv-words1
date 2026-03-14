/** Single verse in the Law vs Grace 4-week curriculum (KJV + 흠정역 + key passage). */
export type CurriculumVerse = {
  id: string;
  reference: string;
  kjv: string;
  korean: string;
  keyPassage: string;
};

/** One week of the curriculum (intro + 10 verses + discussion points). */
export type CurriculumWeek = {
  week: 1 | 2 | 3 | 4;
  title: string;
  intro: string;
  verses: CurriculumVerse[];
  discussionPoints: string[];
};

/** One quiz item (question + 4 options + correct index 0–3). */
export type QuizItem = {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
};

/** One quiz set (10 questions) for a curriculum group. */
export type QuizSet = {
  group: 1 | 2 | 3 | 4;
  title: string;
  questions: QuizItem[];
};
