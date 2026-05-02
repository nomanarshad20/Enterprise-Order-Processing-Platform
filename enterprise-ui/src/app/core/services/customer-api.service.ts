import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { ApiResponse } from '../models/api-response.model';
import { Customer } from '../models/domain.models';
@Injectable({ providedIn: 'root' })
export class CustomerApiService {
  constructor(private api: ApiService) {}
  create(customer: Customer): Observable<ApiResponse<Customer>> { return this.api.post<Customer>('/customers', customer); }
  list(): Observable<ApiResponse<Customer[]>> { return this.api.get<Customer[]>('/customers'); }
  validate(id: number): Observable<ApiResponse<boolean>> { return this.api.get<boolean>(`/customers/${id}/validate`); }
}
