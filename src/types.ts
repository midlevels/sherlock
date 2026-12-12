export type EvidenceCategory = 'physical' | 'circumstantial' | 'spiritual' | 'negative';

export interface Story {
  id: string;
  title: string;
  publicationDate: string;
  collection: string;
  summary: string;
}

export interface EvidenceItem {
  id: string;
  storyId: string;
  title: string;
  category: EvidenceCategory;
  description: string;
  holmesDeduction: string;
  isRedHerring: boolean;
  context: {
    before: string;
    sentence: string;
    after: string;
  };
}
