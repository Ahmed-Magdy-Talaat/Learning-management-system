import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private apiUrl = '/api/v1'; // Adjust this to your backend API URL

  constructor(private http: HttpClient) { }

  register(user: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/registeration`, user);
  }

  activate(activationData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/activate-user`, activationData);
  }

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/sign-in`, credentials);
  }

  getProfile(): Observable<any> {
    return this.http.get(`${this.apiUrl}/me`);
  }
}
