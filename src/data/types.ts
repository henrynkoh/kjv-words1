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
};
