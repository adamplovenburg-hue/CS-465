import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TripData {

  private apiUrl = '/api/trips';

  constructor(private http: HttpClient) {}

  getTrips(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getTrip(tripCode: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${tripCode}`);
  }

  addTrip(trip: any): Observable<any> {
    return this.http.post(this.apiUrl, trip);
  }

  updateTrip(tripCode: string, trip: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${tripCode}`, trip);
  }

  deleteTrip(tripCode: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${tripCode}`);
  }
}

