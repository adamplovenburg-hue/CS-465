import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-trip-card',
  standalone: false,
  styleUrl: './trip-card.css',
  templateUrl: './trip-card.html',
})
export class TripCard {

  @Input() trip: any;

  @Output() edit = new EventEmitter<string>();

  @Output() delete = new EventEmitter<string>();

  editTrip(): void {
    this.edit.emit(this.trip.code);
  }

  deleteTrip(): void {
    this.delete.emit(this.trip.code);
  }
}
