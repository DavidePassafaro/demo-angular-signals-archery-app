import { Component } from '@angular/core';
import { TargetScore, TargetScoreList } from './model/target-score';

@Component({
  selector: 'app-session-tracker',
  templateUrl: './session-tracker.html',
  styleUrl: './session-tracker.scss',
})
export class SessionTracker {
  readonly arrowsPerVolee: number = 6;
  readonly targetScoreList = TargetScoreList;

  currentArrowsScore: TargetScore[] = [];

  totalScore: number = 0;
  totalArrows: number = 0;
  averageScorePerArrow: number = 0;

  sessionVolees: TargetScore[][] = [];

  addScore(scoreKey: TargetScore): void {
    this.currentArrowsScore = [...this.currentArrowsScore, scoreKey];
  }

  addVolee(): void {
    this.sessionVolees = [...this.sessionVolees, this.currentArrowsScore];
    this.currentArrowsScore = [];

    this.totalScore = this.getTotalScore();
    this.totalArrows = this.getTotalArrows();
    this.averageScorePerArrow = this.getAverageScorePerArrow();
  }

  // Private Methods

  private getTotalScore(): number {
    return this.sessionVolees.reduce((a, b) => {
      return a + b.reduce((c, d) => c + d.value, 0);
    }, 0);
  }

  private getTotalArrows(): number {
    return this.sessionVolees.reduce((a, b) => {
      return a + b.length;
    }, 0);
  }

  private getAverageScorePerArrow(): number {
    if (this.getTotalArrows() === 0) {
      return 0;
    }
    return Math.floor((this.getTotalScore() / this.getTotalArrows()) * 10) / 10;
  }
}
