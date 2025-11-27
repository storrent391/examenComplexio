import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post } from '../models/post.model';
import { User } from '../models/user.model';
const baseUrl = 'https://jsonplaceholder.typicode.com/';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  constructor(private http: HttpClient) {}
  getAllUser(): Observable<User[]>{
    return this.http.get<User[]>(`${baseUrl}/users`);
  }
  
  getAll(): Observable<Post[]> {
    return this.http.get<Post[]>(`${baseUrl}/posts`);
  }
  getAllUser4(): Observable<User>{
    return this.http.get<User>(`${baseUrl}/users/4`);
  }
  get(id: any): Observable<Post> {
    return this.http.get<Post>(`${baseUrl}/${id}`);
  }

  create(data: any): Observable<any> {
    return this.http.post(baseUrl, data);
  }

  update(id: any, data: any): Observable<any> {
    return this.http.put(`${baseUrl}/${id}`, data);
  }

  delete(id: any): Observable<any> {
    return this.http.delete(`${baseUrl}/${id}`);
  }

  deleteAll(): Observable<any> {
    return this.http.delete(baseUrl);
  }

  findByTitle(title: any): Observable<Post[]> {
    return this.http.get<Post[]>(`${baseUrl}?title=${title}`);
  }
}
