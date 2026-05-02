import { Injectable } from '@angular/core';
import { forkJoin, map, Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ApiService } from './api.service';
import { ServiceStatus } from '../models/domain.models';
@Injectable({ providedIn: 'root' })
export class StatusApiService {
  private checks = [
    { service: 'Auth Service', route: '/auth/validate-token' }, { service: 'Customer Service', route: '/customers' }, { service: 'Order Service', route: '/orders' },
    { service: 'Inventory Service', route: '/inventory/ping' }, { service: 'Payment Service', route: '/payments/ping' }, { service: 'Invoice Service', route: '/invoices/ping' },
    { service: 'Notification Service', route: '/notifications/ping' }, { service: 'Audit Service', route: '/audit/ping' }
  ];
  constructor(private api: ApiService) {}
  checkAll(): Observable<ServiceStatus[]> { return forkJoin(this.checks.map(item => this.api.get<any>(item.route).pipe(map(res => ({...item, status: res.success ? 'UP' : 'UNKNOWN', message: res.message, lastChecked: new Date(), raw: res} as ServiceStatus)), catchError(err => of({...item, status: 'DOWN', message: err?.message || 'Request failed', lastChecked: new Date(), raw: err} as ServiceStatus))))); }
}
