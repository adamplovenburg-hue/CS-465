import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TripData } from '../trip-data';

@Component({
  selector: 'app-trip-edit',
  standalone: false,
  styleUrl: './trip-edit.css',
  templateUrl: './trip-edit.html',
})
export class TripEdit implements OnInit {

  trip: any = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: ''
  };

  isEdit = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private tripData: TripData
  ) {}

  ngOnInit(): void {
    const tripCode = this.route.snapshot.paramMap.get('tripCode');

    if (tripCode) {
      this.isEdit = true;

      this.tripData.getTrip(tripCode).subscribe({
        next: (data: any) => {
          this.trip = {
            ...data,
            start: data.start ? data.start.substring(0, 10) : ''
          };
        },
        error: (error) => {
          console.error('Error loading trip:', error);
          alert('Could not load trip.');
        }
      });
    }
  }

  saveTrip(): void {
    console.log('Save Trip button clicked');
    console.log('Trip information:', this.trip);

    if (this.isEdit) {
      this.tripData.updateTrip(this.trip.code, this.trip).subscribe({
        next: () => {
          alert('Trip updated successfully!');
          this.router.navigate(['/']);
        },
        error: (error) => {
          console.error('Update error:', error);
          alert('Could not update trip. Check the terminal or browser console.');
        }
      });
    } else {
      this.tripData.addTrip(this.trip).subscribe({
        next: (response: any) => {
          console.log('Trip added:', response);
          alert('Trip added successfully!');
          this.router.navigate(['/']);
        },
        error: (error) => {
          console.error('Add trip error:', error);
          alert('Could not add trip: ' + (error.error?.message || error.message));
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}
