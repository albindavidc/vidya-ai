import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ArticleService } from '../../services/articles';
import { ActivatedRoute, Router } from '@angular/router';
import { ArticleModel } from '../../models/article.model';
import { finalize } from 'rxjs';
import { CreateArticleModel } from '../../models/create-article.model';
import { UpdateArticleModel } from '../../models/update-article.model';
import { ArticleForm } from '../../components/article-form/article-form';
import { ArticleStore } from '../../store/article.store';

@Component({
  selector: 'app-article-editor',
  imports: [ArticleForm],
  templateUrl: './article-editor.html',
  styleUrl: './article-editor.css',
})
export class ArticleEditor implements OnInit {
  private _articleService = inject(ArticleService);
  private _route = inject(ActivatedRoute);
  private _router = inject(Router);
  private _articleStore = inject(ArticleStore);

  articleId = signal<string | null>(null);
  article = signal<ArticleModel | null>(null);

  isLoadingInitial = signal<boolean>(false);
  isEditMode = computed(() => !!this.articleId());
  isDeleting = signal<boolean>(false);
  isSubmitting = signal<boolean>(false);

  isGeneratingAiSummary = signal<boolean>(false);
  latestAiSummary = signal<string | null>(null);

  ngOnInit(): void {
    const id = this._route.snapshot.paramMap.get('id');
    if (id) {
      this.articleId.set(id);
      this.loadArticle(id);
    }
  }

  private loadArticle(id: string): void {
    this.isLoadingInitial.set(true);
    this._articleService
      .getById(id)
      .pipe(finalize(() => this.isLoadingInitial.set(false)))
      .subscribe({
        next: (res) => this.article.set(res),
        error: () => this._router.navigate(['/articles']),
      });
  }

  onSave(formData: CreateArticleModel): void {
    this.isSubmitting.set(true);
    const id = this.articleId();

    const request$ = id
      ? this._articleService.update(id, formData as UpdateArticleModel)
      : this._articleService.create(formData as CreateArticleModel);

    request$.pipe(finalize(() => this.isSubmitting.set(false))).subscribe({
      next: () => this._router.navigate(['/articles']),
      error: (err) => console.error('Save failed', err),
    });
  }

  onDelete(): void {
    const id = this.articleId();
    if (!id || !confirm('Are you sure you want to delete this article?')) {
      return;
    }

    this.isDeleting.set(true);
    this._articleService
      .delete(id)
      .pipe(finalize(() => this.isDeleting.set(false)))
      .subscribe({
        next: () => {
          this._articleStore.removeArticle(id);
          this._router.navigate(['/articles']);
        },
        error: (err) => console.error('Delete failed', err),
      });
  }

  onGenerateAiSummary(content: string): void {
    this.isGeneratingAiSummary.set(true);
    this.latestAiSummary.set(null);

    this._articleService
      .generateAiSummary(content)
      .pipe(finalize(() => this.isGeneratingAiSummary.set(false)))
      .subscribe({
        next: (res) => this.latestAiSummary.set(res.summary),
        error: (err) => console.error('AI Generation failed', err),
      });
  }

  onCancel(): void {
    this._router.navigate(['/articles']);
  }
}
