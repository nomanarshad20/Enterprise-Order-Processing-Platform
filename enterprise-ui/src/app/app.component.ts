import { Component } from '@angular/core';
@Component({ selector: 'app-root', templateUrl: './app.component.html', styleUrls: ['./app.component.scss'] })
export class AppComponent {
  tenantId = localStorage.getItem('tenantId') || 'default';
  nav = [
    { label: 'Dashboard', icon: 'dashboard', route: '/' }, { label: 'Auth', icon: 'lock', route: '/auth' }, { label: 'Customers', icon: 'people', route: '/customers' }, { label: 'Orders', icon: 'shopping_cart', route: '/orders' },
    { label: 'Inventory', icon: 'inventory_2', route: '/inventory' }, { label: 'Payments', icon: 'payments', route: '/payments' }, { label: 'Invoices', icon: 'receipt_long', route: '/invoices' },
    { label: 'Notifications', icon: 'notifications', route: '/notifications' }, { label: 'Audit', icon: 'history', route: '/audit' }
  ];
  saveTenant(): void { localStorage.setItem('tenantId', this.tenantId || 'default'); }
}
