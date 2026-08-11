import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-article-toolbar',
  imports: [],
  templateUrl: './article-toolbar.html',
  styleUrl: './article-toolbar.css',
})
export class ArticleToolbar {
  createArticles = output<void>();
  viewMode = input<'grid' | 'list'>('grid');
  viewModeChange = output<'grid' | 'list'>();
}
