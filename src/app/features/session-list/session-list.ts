import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TrainingSessionService } from '../../core/services/training-session.service';
import { TrainingSession } from '../../core/models/training-session.model';
import { DatePipe, DecimalPipe, AsyncPipe } from '@angular/common';
import {
  calculateTotalScore,
  calculateTotalArrows,
  calculateAverageScorePerArrow,
} from '../../shared/utils/session.utils';
import { map, startWith, switchMap, debounceTime, distinctUntilChanged } from 'rxjs';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

export interface SessionSummary extends TrainingSession {
  totalScore: number;
  totalArrows: number;
  averageScorePerArrow: number;
}

@Component({
  selector: 'app-session-list',
  standalone: true,
  imports: [DatePipe, DecimalPipe, AsyncPipe, ReactiveFormsModule],
  templateUrl: './session-list.html',
  styleUrl: './session-list.scss',
})
export class SessionList {
  private trainingSessionService = inject(TrainingSessionService);
  private router = inject(Router);

  searchControl = new FormControl('');

  sessions$ = this.searchControl.valueChanges.pipe(
    startWith(''),
    debounceTime(300),
    distinctUntilChanged(),
    switchMap((searchTerm) => {
      return this.trainingSessionService.sessions$.pipe(
        map((sessions) => {
          const lowerSearch = (searchTerm || '').toLowerCase();

          return sessions.filter((session) => {
            const title = session.title || 'Sessione senza titolo';
            return title.toLowerCase().includes(lowerSearch);
          });
        }),
      );
    }),
    map((filteredSessions) =>
      filteredSessions.map((session) => ({
        ...session,
        totalScore: calculateTotalScore(session.volees),
        totalArrows: calculateTotalArrows(session.volees),
        averageScorePerArrow: calculateAverageScorePerArrow(session.volees),
      })),
    ),
  );

  goToTracker(): void {
    this.router.navigate(['/session']);
  }

  goToDetail(id: string): void {
    this.router.navigate(['/session-detail', id]);
  }
}
