import { Component, inject, signal } from '@angular/core';
import { AuthStore } from '../../../core/auth/store/auth.store';
import { Role } from '../../../core/auth/models/auth.models';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { PasswordStrength } from '../../../shared/directives/password-strength';

function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value as string;
  const confirm = group.get('confirmPassword')?.value as string;
  return password === confirm ? null : { passwordsMismatch: true };
}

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
  readonly signupForm = this._fb.nonNullable.group(
    {
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      role: this._fb.nonNullable.control<Role>(Role.USER, [Validators.required]),
    },
    { validators: passwordsMatch },
  );

  fieldError(field: string): string | null {
    return this.validationError()[field] || null;
  }

  onSubmit(): void {
    if (this.authStore.loading()) return;

    this.signupForm.markAllAsTouched();

    if (this.signupForm.invalid) {
      const errors: Record<string, string> = {};

      if (this.signupForm.hasError('passwordsMismatch')) {
        errors['confirmPassword'] = "Passwords don't match";
      }

      // Surface first validation error per field
      for (const [key, control] of Object.entries(this.signupForm.controls)) {
        if (control.errors) {
          const firstError = Object.keys(control.errors)[0];
          errors[key] = this._getErrorMessage(key, firstError);
        }
      }

      this.validationError.set(errors);
      return;
    }

    this.validationError.set({});

    const { firstName, lastName, email, password, role } = this.signupForm.getRawValue();
    this.authStore.signUp({ firstName, lastName, email, password, role });
  }

  private _getErrorMessage(field: string, errorKey: string): string {
    const messages: Record<string, Record<string, string>> = {
      firstName: {
        required: 'First name is required',
        minlength: 'At least 2 characters required',
        maxlength: 'At most 50 characters allowed',
      },
      lastName: {
        required: 'Last name is required',
        minlength: 'At least 2 characters required',
        maxlength: 'At most 50 characters allowed',
      },
      email: {
        required: 'Email is required',
        email: 'Invalid email address',
      },
      password: {
        required: 'Password is required',
        minlength: 'At least 6 characters required',
      },
      confirmPassword: {
        required: 'Confirm password is required',
      },
    };

    return messages[field]?.[errorKey] ?? 'Invalid value';
  }
}
