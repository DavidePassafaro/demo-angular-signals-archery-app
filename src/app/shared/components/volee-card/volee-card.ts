import { Component, Input } from '@angular/core';
import { TargetScore } from '../../../features/session-tracker/model/target-score';

@Component({
  selector: 'app-volee-card',
  templateUrl: './volee-card.html',
  styleUrl: './volee-card.scss',
})
export class VoleeCard {
  @Input({ required: true }) volee!: TargetScore[];
  @Input({ required: true }) voleeNumber!: number;
}
