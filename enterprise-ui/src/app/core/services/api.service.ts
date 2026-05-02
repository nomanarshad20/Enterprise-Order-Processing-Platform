import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly baseUrl = environment.apiBaseUrl;
  constructor(private http: HttpClient) {}
  get<T>(path: string): Observable<ApiResponse<T>> { return this.http.get<ApiResponse<T>>(`${this.baseUrl}${path}`, { headers: this.headers() }); }
  post<T>(path: string, body: unknown, extraHeaders: Record<string, string> = {}): Observable<ApiResponse<T>> { return this.http.post<ApiResponse<T>>(`${this.baseUrl}${path}`, body, { headers: this.headers(extraHeaders) }); }
  private headers(extra: Record<string, string> = {}): HttpHeaders {
    const token = localStorage.getItem('accessToken') || 'demo-token-replace-with-jwt';
    const tenantId = localStorage.getItem('tenantId') || 'default';
    return new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}`, 'X-Tenant-ID': tenantId, 'X-Correlation-ID': `ui-${Date.now()}`, ...extra });
  }
}
