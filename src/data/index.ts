import { EVIDENCE as baseEvidence, STORIES as baseStories } from './canonEvidence';
import { EVIDENCE as adventuresEvidence, STORIES as adventuresStories } from './adventuresEvidence';
import { EVIDENCE as caseBookEvidence, STORIES as caseBookStories } from './caseBookEvidence';
import { EVIDENCE as lastBowEvidence, STORIES as lastBowStories } from './lastBowEvidence';
import { EVIDENCE as memoirsEvidence, STORIES as memoirsStories } from './memoirsEvidence';
import { EVIDENCE as returnEvidence, STORIES as returnStories } from './returnEvidence';
import { EVIDENCE as valleyOfFearEvidence, STORIES as valleyOfFearStories } from './valleyOfFearEvidence';

export const STORIES = [
  ...baseStories,
  ...adventuresStories,
  ...memoirsStories,
  ...returnStories,
  ...lastBowStories,
  ...caseBookStories,
  ...valleyOfFearStories,
].sort((a, b) => a.publicationDate.localeCompare(b.publicationDate));

export const EVIDENCE = [
  ...baseEvidence,
  ...adventuresEvidence,
  ...memoirsEvidence,
  ...returnEvidence,
  ...lastBowEvidence,
  ...caseBookEvidence,
  ...valleyOfFearEvidence,
];
