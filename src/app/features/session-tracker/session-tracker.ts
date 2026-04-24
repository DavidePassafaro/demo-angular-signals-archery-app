import { Component, inject } from '@angular/core';
import { TargetScore, TargetScoreList } from '../../core/models/target-score';
import { SessionInfo } from '../../shared/components/session-info/session-info';
import { VoleeCard } from '../../shared/components/volee-card/volee-card';
import { SessionMetadata } from '../../shared/components/session-metadata/session-metadata';
import { TrainingSessionService } from '../../core/services/training-session.service';
import { Router } from '@angular/router';
import { TrainingSession } from '../../core/models/training-session.model';
import { calculateTotalScore, calculateTotalArrows, calculateAverageScorePerArrow } from '../../shared/utils/session.utils';

@Component({
  selector: 'app-session-tracker',
  templateUrl: './session-tracker.html',
  styleUrl: './session-tracker.scss',
  imports: [SessionInfo, VoleeCard, SessionMetadata],
})
export class SessionTracker {
  private trainingSessionService = inject(TrainingSessionService);
  private router = inject(Router);

  sessionTitle: string = '';
  sessionDistance: number | undefined;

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

    this.totalScore = calculateTotalScore(this.sessionVolees);
    this.totalArrows = calculateTotalArrows(this.sessionVolees);
    this.averageScorePerArrow = calculateAverageScorePerArrow(this.sessionVolees);
  }

  saveSession(): void {
    if (this.sessionVolees.length === 0) return;
    
    const newSession: TrainingSession = {
      id: '',
      date: new Date().toISOString(),
      title: this.sessionTitle,
      distance: this.sessionDistance,
      volees: this.sessionVolees,
    };
    
    this.trainingSessionService.createSession(newSession).subscribe(() => {
      this.router.navigate(['/session-list']);
    });
  }

  cancelSession(): void {
    this.router.navigate(['/session-list']);
  }


}
