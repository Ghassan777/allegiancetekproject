import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ResidentialComplex, ComplexesResponse } from '../models/complex.model';

@Injectable({
  providedIn: 'root'
})
export class ComplexService {
  private apiUrl = `${environment.apiUrl}/complexes`;

  constructor(private http: HttpClient) {}

  getComplexes(page: number = 1, perPage: number = 10, search: string = ''): Observable<ComplexesResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('per_page', perPage.toString());
    
    if (search) {
      params = params.set('search', search);
    }

    return this.http.get<ComplexesResponse>(this.apiUrl, { params });
  }

  getComplex(id: number): Observable<{ complex: ResidentialComplex }> {
    return this.http.get<{ complex: ResidentialComplex }>(`${this.apiUrl}/${id}`);
  }

  createComplex(complex: ResidentialComplex): Observable<{ message: string; complex: ResidentialComplex }> {
    return this.http.post<{ message: string; complex: ResidentialComplex }>(this.apiUrl, complex);
  }
}
