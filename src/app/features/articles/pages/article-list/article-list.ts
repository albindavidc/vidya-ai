import { Component, effect, inject } from '@angular/core';
import { ArticleStore } from '../../store/article.store';
import { Router } from '@angular/router';
import { ArticleToolbar } from "../../components/article-toolbar/article-toolbar";
import { ArticleFilter } from "../../components/article-filter/article-filter";
import { ArticleGrid } from "../../components/article-grid/article-grid";

@Component({
  selector: 'app-article-list',
  imports: [ArticleToolbar, ArticleFilter, ArticleGrid],
  templateUrl: './article-list.html',
  styleUrl: './article-list.css',
})
export class ArticleList {
  readonly articleStore = inject(ArticleStore);
  private router = inject(Router);

  constructor() {
    effect(() => {
      this.articleStore.loadArticles({
        page: this.articleStore.page(),
        limit: this.articleStore.limit(),
        search: this.articleStore.search(),
        sortBy: this.articleStore.sortBy(),
        sortOrder: this.articleStore.sortOrder(),
        status: this.articleStore.status() || undefined,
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
    this.router.navigate(['/dashboard/articles/create']);
  }
}
