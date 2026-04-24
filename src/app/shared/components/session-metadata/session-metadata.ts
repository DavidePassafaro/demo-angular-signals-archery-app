import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-session-metadata',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './session-metadata.html',
  styleUrl: './session-metadata.scss'
})
export class SessionMetadata {
  @Input() title: string | undefined = '';
  @Output() titleChange = new EventEmitter<string>();

  @Input() distance: number | undefined;
  @Output() distanceChange = new EventEmitter<number | undefined>();

  @Input() distanceReadonly: boolean = false;

  onTitleChange(newTitle: string) {
    this.titleChange.emit(newTitle);
  }

  onDistanceChange(newDistance: number | undefined) {
    this.distanceChange.emit(newDistance);
  }
}
