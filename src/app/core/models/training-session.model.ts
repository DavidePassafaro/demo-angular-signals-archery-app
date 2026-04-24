import { TargetScore } from './target-score';

export interface TrainingSession {
  id: string;
  date: string;
  title?: string;
  distance?: number;
  location?: string;
  notes?: string;
  volees: TargetScore[][];
}
