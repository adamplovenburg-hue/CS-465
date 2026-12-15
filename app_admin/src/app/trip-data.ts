import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthenticationService } from './services/authentication';

@Injectable({
  providedIn: 'root'
})
export class TripData {

  private apiUrl = '/api/trips';

  constructor(
    private http: HttpClient,
    private authenticationService: AuthenticationService
  ) {}

  private getAuthHeaders(): HttpHeaders {
    const token = this.authenticationService.getToken();

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  getTrips(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getTrip(tripCode: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${tripCode}`);
  }

  addTrip(trip: any): Observable<any> {
    return this.http.post(this.apiUrl, trip, {
      headers: this.getAuthHeaders()
    });
  }

  updateTrip(tripCode: string, trip: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${tripCode}`, trip, {
      headers: this.getAuthHeaders()
    });
  }

  deleteTrip(tripCode: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${tripCode}`, {
      headers: this.getAuthHeaders()
    });
  }
}

