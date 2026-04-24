import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TrainingSessionService } from '../../core/services/training-session.service';
import { TrainingSession } from '../../core/models/training-session.model';
import { DatePipe, DecimalPipe } from '@angular/common';
import { calculateTotalScore, calculateTotalArrows, calculateAverageScorePerArrow } from '../../shared/utils/session.utils';

export interface SessionSummary extends TrainingSession {
  totalScore: number;
  totalArrows: number;
  averageScorePerArrow: number;
}

@Component({
  selector: 'app-session-list',
  standalone: true,
  imports: [DatePipe, DecimalPipe],
  templateUrl: './session-list.html',
  styleUrl: './session-list.scss',
})
export class SessionList implements OnInit {
  private trainingSessionService = inject(TrainingSessionService);
  private router = inject(Router);

  sessions: SessionSummary[] = [];

  ngOnInit(): void {
    this.trainingSessionService.getAllSessions().subscribe((sessions) => {
      this.sessions = sessions.map(session => ({
        ...session,
        totalScore: calculateTotalScore(session.volees),
        totalArrows: calculateTotalArrows(session.volees),
        averageScorePerArrow: calculateAverageScorePerArrow(session.volees)
      }));
    });
  }

  goToTracker(): void {
    this.router.navigate(['/session']);
  }

  goToDetail(id: string): void {
    this.router.navigate(['/session-detail', id]);
  }
}
