import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ApiService } from './api.service';
import { ApiResponse } from '../models/api-response.model';
import { LoginResponse } from '../models/domain.models';
@Injectable({ providedIn: 'root' })
export class AuthApiService {
  constructor(private api: ApiService) {}
  register(email: string, password: string): Observable<ApiResponse<any>> { return this.api.post('/auth/register', { email, password }); }
  login(email: string, password: string): Observable<ApiResponse<LoginResponse>> { return this.api.post<LoginResponse>('/auth/login', { email, password }).pipe(tap(res => { if (res?.data?.accessToken) localStorage.setItem('accessToken', res.data.accessToken); })); }
  validateToken(): Observable<ApiResponse<boolean>> { return this.api.get<boolean>('/auth/validate-token'); }
}
