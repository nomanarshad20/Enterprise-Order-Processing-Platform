import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { OrderApiService } from '../../core/services/order-api.service';
import { CustomerApiService } from '../../core/services/customer-api.service';
import { Customer, Order } from '../../core/models/domain.models';
@Component({ selector: 'app-orders', templateUrl: './orders.component.html' })
export class OrdersComponent implements OnInit {
  customers: Customer[] = []; orders: Order[] = []; displayed = ['id','customerId','amount','status','tenantId','createdAt']; result: any; error='';
  form = this.fb.group({ customerId: [1, Validators.required], amount: [1500, Validators.required], idempotencyKey: [`order-${Date.now()}`, Validators.required] });
  constructor(private fb: FormBuilder, private orderApi: OrderApiService, private customerApi: CustomerApiService) {}
  ngOnInit(): void { this.loadCustomers(); this.loadOrders(); }
  loadCustomers(): void { this.customerApi.list().subscribe({ next: res => this.customers = res.data || [] }); }
  loadOrders(): void { this.orderApi.list().subscribe({ next: res => this.orders = res.data || [], error: err => this.error = JSON.stringify(err.error || err, null, 2) }); }
  create(): void { this.error=''; const v = this.form.value; this.orderApi.create(Number(v.customerId), Number(v.amount), String(v.idempotencyKey)).subscribe({ next: res => { this.result = res; this.form.patchValue({ idempotencyKey: `order-${Date.now()}` }); this.loadOrders(); }, error: err => this.error = JSON.stringify(err.error || err, null, 2) }); }
}
