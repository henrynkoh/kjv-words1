export type Verse = {
  id: string;
  reference: string;
  kjv: string;
  korean: string;
};

export type Topic = {
  id: string;
  category: string;
  title: string;
  promptKo: string;
  description?: string;
  verses: Verse[];
  /** 한글 요약 문장 (예: 예수님 말씀 요약). 프롬프트/나눔 시 참고. */
  sayings?: string[];
  /** 대화·전도 시 던질 수 있는 질문들. */
  discussionQuestions?: string[];
};

/** Long-form teaching topic for "Words of Truth" — Q&A with KJV verses and commentary. */
export type WordsOfTruthTopic = {
  id: string;
  /** Main question (e.g. "How do we know the Bible is really the inspired word of God?") */
  question: string;
  category: string;
  /** Full teaching content: verses, commentary, Editor's Notes. */
  content: string;
  /** Key verses extracted for prompt generation (reference + KJV text). */
  keyVerses?: Verse[];
};
