import { Component, input, OnDestroy, output } from '@angular/core';
import { debounceTime, distinctUntilChanged, Subject, tap } from 'rxjs';
import { ArticleStatus } from '../../models/article.enum';

@Component({
  selector: 'app-article-filter',
  imports: [],
  templateUrl: './article-filter.html',
  styleUrl: './article-filter.css',
})
export class ArticleFilter implements OnDestroy {
  searchQuery = input<string>('');
  private searchSubject = new Subject<string>();

  sortBy = input<string>('createdAt');
  sortOrder = input<'asc' | 'desc'>('desc');
  scope = input<'all' | 'mine'>('all');
  status = input<ArticleStatus | null>(null);

  readonly ArticleStatus = ArticleStatus;

  searchChange = output<string>();
  sortChange = output<{ sortBy: string; sortOrder: 'asc' | 'desc' }>();
  scopeChange = output<'all' | 'mine'>();
  statusChange = output<ArticleStatus | null>();

  constructor() {
    this.searchSubject
      .asObservable()
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap((query) => this.searchChange.emit(query)),
      )
      .subscribe();
  }

  ngOnDestroy(): void {
    this.searchSubject.complete();
  }

  onSearchChange(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.searchSubject.next(inputElement.value);
  }

  onSortChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.sortChange.emit({
      sortBy: selectElement.value,
      sortOrder: this.sortOrder(),
    });
  }

  onStatusChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const value = selectElement.value ? (selectElement.value as ArticleStatus) : null;
    this.statusChange.emit(value);
  }

  toggleSortOrder(): void {
    const newOrder = this.sortOrder() === 'desc' ? 'asc' : 'desc';
    this.sortChange.emit({
      sortBy: this.sortBy(),
      sortOrder: newOrder,
    });
  }

  onScopeChange(scope: 'all' | 'mine'): void {
    this.scopeChange.emit(scope);
  }
}
