import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Admin, AdminsResponse } from '../models/admin.model';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = `${environment.apiUrl}/admins`;

  constructor(private http: HttpClient) {}

  getAdmins(page: number = 1, perPage: number = 10, search: string = ''): Observable<AdminsResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('per_page', perPage.toString());
    
    if (search) {
      params = params.set('search', search);
    }

    return this.http.get<AdminsResponse>(this.apiUrl, { params });
  }

  getAdmin(id: number): Observable<{ admin: Admin }> {
    return this.http.get<{ admin: Admin }>(`${this.apiUrl}/${id}`);
  }

  createAdmin(admin: Admin): Observable<{ message: string; admin: Admin }> {
    return this.http.post<{ message: string; admin: Admin }>(this.apiUrl, admin);
  }
}
