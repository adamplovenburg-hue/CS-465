import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TripData } from '../trip-data';

@Component({
  selector: 'app-trip-list',
  standalone: false,
  styleUrl: './trip-list.css',
  templateUrl: './trip-list.html',
})
export class TripList implements OnInit {

  trips: any[] = [];

  constructor(
    private tripData: TripData,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadTrips();
  }

  loadTrips(): void {
    this.tripData.getTrips().subscribe({
      next: (data: any) => {
        this.trips = data;
      },
      error: (error) => {
        console.error('Error loading trips:', error);
      }
    });
  }

  addTrip(): void {
    this.router.navigate(['/add']);
  }

  editTrip(tripCode: string): void {
    this.router.navigate(['/edit', tripCode]);
  }

  deleteTrip(tripCode: string): void {
    if (confirm('Are you sure you want to delete this trip?')) {
      this.tripData.deleteTrip(tripCode).subscribe({
        next: () => {
          this.loadTrips();
        },
        error: (error) => {
          console.error('Error deleting trip:', error);
        }
      });
    }
  }
}

