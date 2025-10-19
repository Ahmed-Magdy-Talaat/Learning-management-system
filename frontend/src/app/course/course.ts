import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Course {
  private apiUrl = '/api/v1'; // Adjust this to your backend API URL

  constructor(private http: HttpClient) { }

  getCourses(): Observable<any> {
    return this.http.get(`${this.apiUrl}/courses/all`);
  }

  getCourse(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/course/${id}`);
  }
}
