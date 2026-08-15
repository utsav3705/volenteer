import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { VolunteerDto, CreateVolunteerDto } from '../models/volunteer.model';

@Injectable({ providedIn: 'root' })
export class VolunteerService {
  private apiUrl = `${environment.apiUrl}/volunteers`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<VolunteerDto[]> {
    return this.http.get<VolunteerDto[]>(this.apiUrl);
  }

  getById(id: number): Observable<VolunteerDto> {
    return this.http.get<VolunteerDto>(`${this.apiUrl}/${id}`);
  }

  getByUserId(userId: number): Observable<VolunteerDto> {
    return this.http.get<VolunteerDto>(`${this.apiUrl}/by-user/${userId}`);
  }

  create(dto: CreateVolunteerDto): Observable<VolunteerDto> {
    return this.http.post<VolunteerDto>(this.apiUrl, dto);
  }

  update(id: number, dto: CreateVolunteerDto): Observable<VolunteerDto> {
    return this.http.put<VolunteerDto>(`${this.apiUrl}/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
