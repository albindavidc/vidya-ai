import { Component, input } from '@angular/core';
import { ArticleStatus } from '../../models/article.enum';
import { ArticleModel } from '../../models/article.model';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-article-card',
  imports: [DatePipe, RouterLink],
  templateUrl: './article-card.html',
  styleUrl: './article-card.css',
})
export class ArticleCard {
  article = input.required<ArticleModel>();
  viewMode = input<'grid' | 'list'>('grid');
  readonly ArticleStatus = ArticleStatus;
}
