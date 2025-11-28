import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GoRestUser } from '../models/gorestUser.model';

const baseUrl = 'https://gorest.co.in/public/v2/users';

@Injectable({
  providedIn: 'root',
})
export class GoRestService {

  private token = 'c9ad2b0627fb0a1991206d679e88b9ebd589a94b8b6b5de7e4f31007d05cc232';

  constructor(private http: HttpClient) {}

  private getHeaders() {
    return new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
      'Content-Type': 'application/json'
    });
  }

  // ----------------------
  //   CONSULTES
  // ----------------------

  getAll(): Observable<GoRestUser[]> {
    return this.http.get<GoRestUser[]>(baseUrl, { headers: this.getHeaders() });
  }

  get(id: number): Observable<GoRestUser> {
    return this.http.get<GoRestUser>(`${baseUrl}/${id}`, { headers: this.getHeaders() });
  }

  // ----------------------
  //   CREAR / UPDATE / DELETE
  // ----------------------

  create(data: GoRestUser): Observable<GoRestUser> {
    return this.http.post<GoRestUser>(baseUrl, data, { headers: this.getHeaders() });
  }

  update(id: number, data: GoRestUser): Observable<any> {
    return this.http.put(`${baseUrl}/${id}`, data, { headers: this.getHeaders() });
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${baseUrl}/${id}`, { headers: this.getHeaders() });
  }

  deleteAll(): Observable<any> {
    return this.http.delete(baseUrl, { headers: this.getHeaders() });
  }

  // ----------------------
  //   CERCA PER EMAIL
  // ----------------------

  findByEmail(email: string): Observable<GoRestUser[]> {
    return this.http.get<GoRestUser[]>(`${baseUrl}?email=${email}`, {
      headers: this.getHeaders()
    });
  }
}
