import { Component, inject } from '@angular/core';
import { AuthStore } from '../../../core/auth/auth.store';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PasswordStrength } from '../../../shared/directives/password-strength';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, PasswordStrength],
  templateUrl: './login.html',
  styleUrl: '../signup/signup.css', // Re-use signup styles
})
export class Login {
  private readonly _fb = inject(FormBuilder);
  readonly authStore = inject(AuthStore);

  readonly loginForm = this._fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  onSubmit(): void {
    if (this.authStore.loading() || this.loginForm.invalid) return;

    // TODO: Connect to authStore.login
    console.log('Login Payload:', this.loginForm.getRawValue());
  }
}
