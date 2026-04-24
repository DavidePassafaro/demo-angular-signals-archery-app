import { TargetScore } from '../../features/session-tracker/model/target-score';

export function calculateTotalScore(volees: TargetScore[][]): number {
  if (!volees) return 0;
  return volees.reduce((total, volee) => {
    return total + volee.reduce((voleeTotal, arrow) => voleeTotal + arrow.value, 0);
  }, 0);
}

export function calculateTotalArrows(volees: TargetScore[][]): number {
  if (!volees) return 0;
  return volees.reduce((total, volee) => total + volee.length, 0);
}

export function calculateAverageScorePerArrow(volees: TargetScore[][]): number {
  const totalArrows = calculateTotalArrows(volees);
  if (totalArrows === 0) {
    return 0;
  }
  const totalScore = calculateTotalScore(volees);
  return Math.floor((totalScore / totalArrows) * 10) / 10;
}
