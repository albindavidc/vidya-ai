import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ArticleQueryParamsModel } from '../models/article-query-params.model';
import { Observable } from 'rxjs';
import { PaginatedResultModel } from '../../../shared/models/paginated-result.model';
import { ArticleModel } from '../models/article.model';
import { CreateArticleModel } from '../models/create-article.model';
import { UpdateArticleModel } from '../models/update-article.model';

@Injectable({
  providedIn: 'root',
})
export class ArticleService {
  private readonly _httpClient = inject(HttpClient);
  private readonly _baseUrl = `${environment.apiUrl}/articles`;

  getById(id: string): Observable<ArticleModel> {
    return this._httpClient.get<ArticleModel>(`${this._baseUrl}/${id}`);
  }

  create(dto: CreateArticleModel): Observable<ArticleModel> {
    return this._httpClient.post<ArticleModel>(`${this._baseUrl}`, dto);
  }
  update(id: string, dto: UpdateArticleModel): Observable<ArticleModel> {
    return this._httpClient.put<ArticleModel>(`${this._baseUrl}/${id}`, dto);
  }
  delete(id: string): Observable<void> {
    return this._httpClient.delete<void>(`${this._baseUrl}/${id}`);
  }

  generateAiSummary(content: string): Observable<{ summary: string }> {
    return this._httpClient.post<{ summary: string }>(`${this._baseUrl}/ai/summary`, { content });
  }

  getArticles(params: ArticleQueryParamsModel): Observable<PaginatedResultModel<ArticleModel>> {
    let httpParams = new HttpParams()
      .set('page', (params.page ?? 1).toString())
      .set('limit', (params.limit ?? 10).toString());

    if (params.search) httpParams = httpParams.set('search', params.search);
    if (params.sortBy) httpParams = httpParams.set('sortBy', params.sortBy);
    if (params.sortOrder) httpParams = httpParams.set('sortOrder', params.sortOrder);
    if (params.status) httpParams = httpParams.set('status', params.status);
    if (params.scope) httpParams = httpParams.set('scope', params.scope);
    if (params.authorId) httpParams = httpParams.set('authorId', params.authorId);

    return this._httpClient.get<PaginatedResultModel<ArticleModel>>(`${this._baseUrl}`, {
      params: httpParams,
    });
  }
}
