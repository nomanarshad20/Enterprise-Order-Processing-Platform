import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { CustomerApiService } from '../../core/services/customer-api.service';
import { Customer } from '../../core/models/domain.models';
@Component({ selector: 'app-customers', templateUrl: './customers.component.html' })
export class CustomersComponent implements OnInit {
  customers: Customer[] = []; displayed = ['id','name','email','phone','status','tenantId']; result: any; error='';
  form = this.fb.group({ firstName: ['Noman', Validators.required], lastName: ['Arshad', Validators.required], email: ['noman@test.com', [Validators.required, Validators.email]], phone: ['03000000000'], status: ['ACTIVE'] });
  constructor(private fb: FormBuilder, private customerApi: CustomerApiService) {}
  ngOnInit(): void { this.load(); }
  load(): void { this.customerApi.list().subscribe({ next: res => this.customers = res.data || [], error: err => this.error = JSON.stringify(err.error || err, null, 2) }); }
  create(): void { this.error=''; this.customerApi.create(this.form.value as Customer).subscribe({ next: res => { this.result = res; this.load(); }, error: err => this.error = JSON.stringify(err.error || err, null, 2) }); }
}
