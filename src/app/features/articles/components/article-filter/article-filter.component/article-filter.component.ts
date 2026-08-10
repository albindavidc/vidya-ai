import { Component, input, OnDestroy, output } from '@angular/core';
import { debounceTime, distinctUntilChanged, Subject, tap } from 'rxjs';

@Component({
  selector: 'app-article-filter.component',
  imports: [],
  templateUrl: './article-filter.component.html',
  styleUrl: './article-filter.component.css',
})
export class ArticleFilterComponent implements OnDestroy {
  searchQuery = input<string>('');
  private searchSubject = new Subject<string>();

  sortBy = input<string>('createdAt');
  sortOrder = input<'asc' | 'desc'>('desc');

  searchChange = output<string>();
  sortChange = output<{ sortBy: string; sortOrder: 'asc' | 'desc' }>();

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

  toggleSortOrder(): void {
    const newOrder = this.sortOrder() === 'desc' ? 'asc' : 'desc';
    this.sortChange.emit({
      sortBy: this.sortBy(),
      sortOrder: newOrder,
    });
  }
}
