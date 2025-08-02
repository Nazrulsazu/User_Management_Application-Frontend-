import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  role: number;
  isBlocked: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private apiUrl = 'https://localhost:7002/api/users';

  constructor(private http: HttpClient) {}

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  getById(id:number):Observable<User>{
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  blockUser(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/block`, {});
  }

  unblockUser(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/unblock`, {});
  }

  promoteUser(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/promote`, {});
  }

  demoteUser(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/demote`, {});
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  updateUser(id: number, data: Partial<User>): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/update`, data);
  }
}
