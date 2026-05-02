import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthApiService } from '../../core/services/auth-api.service';
@Component({ selector: 'app-auth', templateUrl: './auth.component.html' })
export class AuthComponent {
  form = this.fb.group({ email: ['admin@test.com', [Validators.required, Validators.email]], password: ['admin123', Validators.required] });
  result: any;
  error = '';
  constructor(private fb: FormBuilder, private authApi: AuthApiService) {}
  register(): void { this.call(() => this.authApi.register(this.form.value.email!, this.form.value.password!)); }
  login(): void { this.call(() => this.authApi.login(this.form.value.email!, this.form.value.password!)); }
  validate(): void { this.call(() => this.authApi.validateToken()); }
  private call(fn: () => any): void { this.error = ''; fn().subscribe({ next: (res: any) => this.result = res, error: (err: any) => this.error = JSON.stringify(err.error || err, null, 2) }); }
}
