import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Building, BuildingsResponse } from '../models/building.model';

@Injectable({
  providedIn: 'root'
})
export class BuildingService {
  private apiUrl = `${environment.apiUrl}/buildings`;

  constructor(private http: HttpClient) {}

  getBuildings(page: number = 1, perPage: number = 10, complexId?: number): Observable<BuildingsResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('per_page', perPage.toString());
    
    if (complexId) {
      params = params.set('complex_id', complexId.toString());
    }

    return this.http.get<BuildingsResponse>(this.apiUrl, { params });
  }

  getBuilding(id: number): Observable<{ building: Building }> {
    return this.http.get<{ building: Building }>(`${this.apiUrl}/${id}`);
  }

  createBuilding(building: Building): Observable<{ message: string; building: Building }> {
    return this.http.post<{ message: string; building: Building }>(this.apiUrl, building);
  }

  deleteBuilding(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }
}
