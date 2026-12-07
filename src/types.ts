export type EvidenceCategory = 'physical' | 'circumstantial' | 'spiritual';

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
}
