import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ArticleService } from '../../services/articles';
import { ArticleModel } from '../../models/article.model';
import { DatePipe } from '@angular/common';
import { AuthStore } from '../../../../core/auth/store/auth.store';
import { ArticleStore } from '../../store/article.store';

@Component({
  selector: 'app-article-view',
  imports: [DatePipe, RouterLink],
  templateUrl: './article-view.html',
  styleUrl: './article-view.css',
})
export class ArticleView implements OnInit {
  private readonly _route = inject(ActivatedRoute);
  private readonly _router = inject(Router);
  private readonly _articleService = inject(ArticleService);
  private readonly _authStore = inject(AuthStore);
  private readonly _articleStore = inject(ArticleStore);

  article = signal<ArticleModel | null>(null);
  isLoading = signal<boolean>(true);
  isDeleting = signal<boolean>(false);
  showDeleteDialog = signal<boolean>(false);

  isAuthor = computed(() => {
    const currentUserId = this._authStore.user()?.id;
    const authorId = this.article()?.authorId;
    return !!currentUserId && currentUserId === authorId;
  });

  ngOnInit(): void {
    const id = this._route.snapshot.paramMap.get('id');
    if (id) {
      this.loadArticle(id);
    } else {
      this._router.navigate(['/articles']);
    }
  }

  private loadArticle(id: string): void {
    this._articleService.getById(id).subscribe({
      next: (res) => {
        this.article.set(res);
        this.isLoading.set(false);
      },
      error: () => {
        this._router.navigate(['/articles']);
      },
    });
  }

  goBack(): void {
    this._router.navigate(['/articles']);
  }

  onDeleteClick(): void {
    this.showDeleteDialog.set(true);
  }

  onCancelDelete(): void {
    this.showDeleteDialog.set(false);
  }

  onConfirmDelete(): void {
    const id = this.article()?.id;
    if (!id) return;

    this.isDeleting.set(true);
    this._articleService.delete(id).subscribe({
      next: () => {
        this.isDeleting.set(false);
        this.showDeleteDialog.set(false);
        this._articleStore.removeArticle(id);
        this._router.navigate(['/articles']);
      },
      error: () => {
        this.isDeleting.set(false);
        this.showDeleteDialog.set(false);
      },
    });
  }
}
