import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { ApiResponse } from '../models/api-response.model';
import { Order } from '../models/domain.models';
@Injectable({ providedIn: 'root' })
export class OrderApiService {
  constructor(private api: ApiService) {}
  create(customerId: number, amount: number, idempotencyKey: string): Observable<ApiResponse<Order>> { return this.api.post<Order>('/orders', { customerId, amount }, { 'Idempotency-Key': idempotencyKey }); }
  list(): Observable<ApiResponse<Order[]>> { return this.api.get<Order[]>('/orders'); }
  get(id: number): Observable<ApiResponse<Order>> { return this.api.get<Order>(`/orders/${id}`); }
}
