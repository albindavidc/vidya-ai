import { Component, inject, input, output } from '@angular/core';
import { AuthStore } from '../../../../core/auth/store/auth.store';
import { Role } from '../../../../core/auth/models/auth.models';

@Component({
  selector: 'app-article-toolbar',
  imports: [],
  templateUrl: './article-toolbar.html',
  styleUrl: './article-toolbar.css',
})
export class ArticleToolbar {
  public readonly authStore = inject(AuthStore);
  public readonly Role = Role;

  createArticles = output<void>();
  viewMode = input<'grid' | 'list'>('grid');
  viewModeChange = output<'grid' | 'list'>();

  public logout(): void {
    this.authStore.logout();
  }
}
