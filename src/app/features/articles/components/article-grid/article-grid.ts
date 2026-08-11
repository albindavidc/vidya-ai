import { Component, input, output } from '@angular/core';
import { ArticleModel } from '../../models/article.model';
import { PaginatorState } from 'primeng/types/paginator';
import { ArticleCard } from '../article-card/article-card';
import { PaginatorModule } from 'primeng/paginator';

@Component({
  selector: 'app-article-grid',
  imports: [ArticleCard, PaginatorModule],
  templateUrl: './article-grid.html',
  styleUrl: './article-grid.css',
})
export class ArticleGrid {
  readonly articles = input.required<ArticleModel[]>();
  readonly total = input.required<number>();
  readonly page = input.required<number>();
  readonly limit = input.required<number>();
  readonly viewMode = input<'grid' | 'list'>('grid');
  readonly pageChange = output<number>();

  handlePageChange(event: PaginatorState) {
    const newPage = (event.page || 0) + 1;
    this.pageChange.emit(newPage);
  }
}
