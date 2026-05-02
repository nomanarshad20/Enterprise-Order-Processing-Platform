import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { AuthComponent } from './features/auth/auth.component';
import { CustomersComponent } from './features/customers/customers.component';
import { OrdersComponent } from './features/orders/orders.component';
import { ServiceStatusComponent } from './features/inventory/service-status.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'auth', component: AuthComponent },
  { path: 'customers', component: CustomersComponent },
  { path: 'orders', component: OrdersComponent },
  { path: 'inventory', component: ServiceStatusComponent, data: { title: 'Inventory Service', route: '/inventory/ping' } },
  { path: 'payments', component: ServiceStatusComponent, data: { title: 'Payment Service', route: '/payments/ping' } },
  { path: 'invoices', component: ServiceStatusComponent, data: { title: 'Invoice Service', route: '/invoices/ping' } },
  { path: 'notifications', component: ServiceStatusComponent, data: { title: 'Notification Service', route: '/notifications/ping' } },
  { path: 'audit', component: ServiceStatusComponent, data: { title: 'Audit Service', route: '/audit/ping' } },
  { path: '**', redirectTo: '' }
];

@NgModule({ imports: [RouterModule.forRoot(routes)], exports: [RouterModule] })
export class AppRoutingModule {}
