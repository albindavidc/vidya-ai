import { Component, effect, inject, signal } from '@angular/core';
import { ArticleStore } from '../../store/article.store';
import { Router } from '@angular/router';
import { ArticleToolbar } from '../../components/article-toolbar/article-toolbar';
import { ArticleFilter } from '../../components/article-filter/article-filter';
import { ArticleGrid } from '../../components/article-grid/article-grid';
import { ArticleStatus } from '../../models/article.enum';

@Component({
  selector: 'app-article-list',
  imports: [ArticleToolbar, ArticleFilter, ArticleGrid],
  templateUrl: './article-list.html',
  styleUrl: './article-list.css',
})
export class ArticleList {
  readonly articleStore = inject(ArticleStore);
  private router = inject(Router);

  viewMode = signal<'grid' | 'list'>(
    (localStorage.getItem('articleViewMode') as 'grid' | 'list') || 'grid',
  );

  constructor() {
    effect(() => {
      this.articleStore.loadArticles({
        page: this.articleStore.page(),
        limit: this.articleStore.limit(),
        search: this.articleStore.search(),
        sortBy: this.articleStore.sortBy(),
        sortOrder: this.articleStore.sortOrder(),
        status: this.articleStore.status() || undefined,
        scope: this.articleStore.scope(),
      });
    });
  }

  onPageChange(newPage: number): void {
    this.articleStore.setPage(newPage);
  }

  onSearch(term: string): void {
    this.articleStore.setSearch(term);
    this.articleStore.setPage(1);
  }

  onSort(sortData: { sortBy: string; sortOrder: 'asc' | 'desc' }): void {
    this.articleStore.setSort(sortData.sortBy, sortData.sortOrder);
  }

  navigateToCreate(): void {
    this.router.navigate(['/articles/create']);
  }

  onViewModeChange(mode: 'grid' | 'list'): void {
    this.viewMode.set(mode);
    localStorage.setItem('articleViewMode', mode);
  }

  onScopeChange(scope: 'all' | 'mine'): void {
    this.articleStore.setScope(scope);
  }

  onStatusChange(status: ArticleStatus | null): void {
    this.articleStore.setStatus(status);
  }
}
