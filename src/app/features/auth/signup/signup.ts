import { Component, inject, signal } from '@angular/core';
import { AuthStore } from '../../../core/auth/auth.store';
import { ClientSignupSchema, Role } from '../../../core/auth/auth.models';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { z } from 'zod';
import { PasswordStrength } from '../../../shared/directives/password-strength';

const FormSignupSchema = ClientSignupSchema.extend({
  confirmPassword: z.string().min(1, 'Confirm password is required'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, PasswordStrength],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  private readonly _fb = inject(FormBuilder);
  readonly authStore = inject(AuthStore);
  readonly Role = Role;

  validationError = signal<Record<string, string>>({});
  readonly signupForm = this._fb.nonNullable.group({
    firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
    lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]],
    role: this._fb.nonNullable.control<Role>(Role.USER, [Validators.required]),
  });

  fieldError(field: string): string | null {
    return this.validationError()[field] || null;
  }

  onSubmit(): void {
    if (this.authStore.loading()) return;

    const result = FormSignupSchema.safeParse(this.signupForm.getRawValue());
    if (!result.success) {
      const errors = result.error.issues.reduce(
        (acc, issue) => {
          const key = issue.path[0].toString();
          if (key) acc[key] = issue.message;
          return acc;
        },
        {} as Record<string, string>,
      );
      this.validationError.set(errors);
      return;
    }

    this.validationError.set({});

    const payload = {
      firstName: result.data.firstName,
      lastName: result.data.lastName,
      email: result.data.email,
      password: result.data.password,
      role: result.data.role,
    };
    this.authStore.signUp(payload);
  }
}
