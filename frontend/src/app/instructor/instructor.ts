import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Instructor {
  private apiUrl = '/api/v1'; // Adjust this to your backend API URL

  constructor(private http: HttpClient) { }

  uploadCourse(course: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/upload-course`, course);
  }

  editCourse(id: string, course: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/update-course/${id}`, course);
  }

  getInstructorCourses(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/get-courseForInstructor/${id}`);
  }

  getInstructorOrders(): Observable<any> {
    return this.http.get(`${this.apiUrl}/orders-instructors`);
  }
}
