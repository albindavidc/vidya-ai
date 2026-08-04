import { Component, contentChild, inject, TemplateRef } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Router } from '@angular/router';
import { AuthStore } from '../../../core/auth/store/auth.store';
import { Role } from '../../../core/auth/models/auth.models';

@Component({
  selector: 'app-sidebar',
  imports: [NgTemplateOutlet],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  private readonly _authStore = inject(AuthStore);
  private readonly _router = inject(Router);
  
  public readonly user = this._authStore.user;
  public readonly Role = Role;

  public customProfileTemplate = contentChild<TemplateRef<void>>('customProfile');

  public logout(): void {
    this._authStore.logout();
    this._router.navigate(['/auth/login']);
  }
}
