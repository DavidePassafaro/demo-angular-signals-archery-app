import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TrainingSessionService } from '../../core/services/training-session.service';
import { TrainingSession } from '../../core/models/training-session.model';
import { SessionInfo } from '../../shared/components/session-info/session-info';
import { VoleeCard } from '../../shared/components/volee-card/volee-card';
import { SessionMetadata } from '../../shared/components/session-metadata/session-metadata';
import { DatePipe } from '@angular/common';
import { calculateTotalScore, calculateTotalArrows, calculateAverageScorePerArrow } from '../../shared/utils/session.utils';

@Component({
  selector: 'app-session-detail',
  standalone: true,
  imports: [SessionInfo, VoleeCard, SessionMetadata, DatePipe],
  templateUrl: './session-detail.html',
  styleUrl: './session-detail.scss',
})
export class SessionDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private trainingSessionService = inject(TrainingSessionService);

  session: TrainingSession | null = null;
  totalScore = 0;
  totalArrows = 0;
  averageScorePerArrow = 0;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.trainingSessionService.getSessionById(id).subscribe((session) => {
        if (session) {
          this.session = session;
          this.totalScore = calculateTotalScore(session.volees);
          this.totalArrows = calculateTotalArrows(session.volees);
          this.averageScorePerArrow = calculateAverageScorePerArrow(session.volees);
        } else {
          this.router.navigate(['/session-list']);
        }
      });
    }
  }

  onTitleChange(newTitle: string): void {
    if (this.session) {
      this.session.title = newTitle;
      this.trainingSessionService.updateSession(this.session).subscribe();
    }
  }

  deleteSession(): void {
    if (this.session && confirm('Sei sicuro di voler eliminare questa sessione?')) {
      this.trainingSessionService.deleteSession(this.session.id).subscribe(() => {
        this.router.navigate(['/session-list']);
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/session-list']);
  }
}
