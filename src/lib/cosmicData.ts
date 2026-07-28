import guideEntries from '../../croliatadr/gliude';
import factEntries from '../../croliatadr/kasfahts';
import challengeRounds from '../../croliatadr/matchingchallenge';

export type GuideEntry = {
  id: number;
  name: string;
  type: string;
  description: string;
  distance: string;
  magnitude: number;
  temperature: string;
  radius: string;
  mass: string;
  constellation: string;
  keyFacts: string[];
};

export type FactEntry = {
  id: number;
  title: string;
  tag: string;
  description: string;
};

export type ChallengeOption = {
  text: string;
  statementId: number | null;
  isCorrect: boolean;
};

export type ChallengeRound = {
  id: number;
  title: string;
  statements: string[];
  options: ChallengeOption[];
};

export const cosmicGuideEntries = guideEntries as GuideEntry[];
export const cosmicFactEntries = factEntries as FactEntry[];
export const cosmicChallengeRounds = challengeRounds as ChallengeRound[];
