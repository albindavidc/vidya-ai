import { Component, input } from '@angular/core';
import { ArticleStatus } from '../../models/article.enum';
import { ArticleModel } from '../../models/article.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-article-card',
  imports: [DatePipe],
  templateUrl: './article-card.html',
  styleUrl: './article-card.css',
})
export class ArticleCard {
  article = input.required<ArticleModel>();
  readonly ArticleStatus = ArticleStatus;
}
