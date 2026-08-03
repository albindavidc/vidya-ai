import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthStore } from '../../../core/auth/store/auth.store';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-otp',
  imports: [ReactiveFormsModule],
  templateUrl: './otp.html',
  styleUrl: '../signup/signup.css', // Re-use signup styles
})
export class Otp implements OnInit {
  private readonly _fb = inject(FormBuilder);
  readonly authStore = inject(AuthStore);
  private readonly _router = inject(Router);

  validationError = signal<string | null>(null);

  readonly otpForm = this._fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    otp: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]],
  });

  ngOnInit(): void {
    if (this.authStore.isAuthenticated()) {
      this._router.navigate(['/']);
      return;
    }

    const pendingUser = this.authStore.pendingUser();
    if (pendingUser) {
      this.otpForm.patchValue({ email: pendingUser.email });
    } else {
      this._router.navigate(['/signup']);
    }
  }

  onSubmit(): void {
    if (this.authStore.loading() || this.otpForm.invalid) return;

    this.validationError.set(null);
    this.authStore.verifyOtp(this.otpForm.getRawValue());
  }
}
