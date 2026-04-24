import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-session-info',
  templateUrl: './session-info.html',
  styleUrl: './session-info.scss',
})
export class SessionInfo {
  @Input({ required: true }) totalScore!: number;
  @Input({ required: true }) totalArrows!: number;
  @Input({ required: true }) averageScorePerArrow!: number;
}
