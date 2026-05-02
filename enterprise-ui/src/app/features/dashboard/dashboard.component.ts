import { Component, OnInit } from '@angular/core';
import { StatusApiService } from '../../core/services/status-api.service';
import { ServiceStatus } from '../../core/models/domain.models';
@Component({ selector: 'app-dashboard', templateUrl: './dashboard.component.html' })
export class DashboardComponent implements OnInit {
  statuses: ServiceStatus[] = [];
  loading = false;
  constructor(private statusApi: StatusApiService) {}
  ngOnInit(): void { this.refresh(); }
  refresh(): void { this.loading = true; this.statusApi.checkAll().subscribe({ next: data => { this.statuses = data; this.loading = false; }, error: () => this.loading = false }); }
  count(status: string): number { return this.statuses.filter(s => s.status === status).length; }
}
