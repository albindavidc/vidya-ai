import { Component, effect, inject, input, output } from '@angular/core';
import { FormArray, FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ArticleStatus } from '../../models/article.enum';
import { ArticleModel } from '../../models/article.model';

@Component({
  selector: 'app-article-form',
  imports: [ReactiveFormsModule],
  templateUrl: './article-form.html',
  styleUrl: './article-form.css',
})
export class ArticleForm {
  private fb = inject(FormBuilder);
  readonly ArticleStatus = ArticleStatus;

  initialData = input<ArticleModel | null>(null);
  isSubmitting = input<boolean>(false);
  isGeneratingSummary = input<boolean>(false);
  generatedSummary = input<string | null>(null);

  formSave = output<ArticleModel>();
  formCancel = output<void>();
  formGenerateAiSummary = output<string>();

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.maxLength(250)]],
    content: ['', [Validators.required, Validators.minLength(10)]],
    coverImages: this.fb.array<FormControl<string>>([]),
    summary: [''],
    status: [ArticleStatus.DRAFT],
    slug: [''],
  });

  get coverImages(): FormArray<FormControl<string>> {
    return this.form.get('coverImages') as FormArray<FormControl<string>>;
  }

  addCoverImage(url = ''): void {
    this.coverImages.push(this.fb.control(url));
  }

  removeCoverImage(index: number): void {
    this.coverImages.removeAt(index);
  }

  private setCoverImages(images: string[]): void {
    this.coverImages.clear();
    images.forEach((img) => this.addCoverImage(img));
  }

  constructor() {
    effect(() => {
      const data = this.initialData();
      if (data) {
        this.form.patchValue({
          title: data.title,
          description: data.description,
          content: data.content,
          summary: data.summary,
          status: data.status,
          slug: data.slug,
        });
        this.setCoverImages(data.coverImages ?? []);
      }
    });

    effect(() => {
      const newSummary = this.generatedSummary();
      if (newSummary) {
        this.form.patchValue({
          summary: newSummary,
        });
      }
    });
  }

  onGenerateAiSummary(): void {
    const content = this.form.get('content')?.value || '';
    if (content) {
      this.formGenerateAiSummary.emit(content);
    }
  }

  onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const { title, description, content, summary, status, slug } = this.form.getRawValue();

    this.formSave.emit({
      ...this.initialData(),
      title,
      description,
      content,
      summary,
      status,
      slug,
      coverImages: this.coverImages.value,
    } as ArticleModel);
  }
}
