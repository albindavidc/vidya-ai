import { Component, output } from '@angular/core';

@Component({
  selector: 'app-article-toolbar',
  imports: [],
  templateUrl: './article-toolbar.html',
  styleUrl: './article-toolbar.css',
})
export class ArticleToolbar {
  createArticles = output<void>();
}
