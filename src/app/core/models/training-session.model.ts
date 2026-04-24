import { TargetScore } from '../../features/session-tracker/model/target-score';

export interface TrainingSession {
  id: string;
  date: string;
  title?: string;
  distance?: number;
  location?: string;
  notes?: string;
  volees: TargetScore[][];
}
