import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
@Component({ selector: 'app-service-status', templateUrl: './service-status.component.html' })
export class ServiceStatusComponent implements OnInit {
  title = 'Service'; routePath = ''; result: any; error = '';
  constructor(private route: ActivatedRoute, private api: ApiService) {}
  ngOnInit(): void { this.route.data.subscribe(data => { this.title = data['title']; this.routePath = data['route']; this.ping(); }); }
  ping(): void { this.error=''; this.api.get<any>(this.routePath).subscribe({ next: res => this.result = res, error: err => { this.result = null; this.error = JSON.stringify(err.error || err, null, 2); } }); }
}
