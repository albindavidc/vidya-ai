import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ArticleQueryParamsModel } from '../models/article-query-params.model';
import { Observable } from 'rxjs';
import { PaginatedResultModel } from '../../../shared/models/paginated-result.model';
import { ArticleModel } from '../models/article.model';

@Injectable({
  providedIn: 'root',
})
export class ArticleService {
  private readonly _httpClient = inject(HttpClient);
  private readonly _baseUrl = `${environment.apiUrl}/articles`;

  getArticles(params: ArticleQueryParamsModel): Observable<PaginatedResultModel<ArticleModel>> {
    let httpParams = new HttpParams()
      .set('page', params.page.toString())
      .set('limit', params.limit.toString());

    if (params.search) httpParams = httpParams.set('search', params.search);
    if (params.sortBy) httpParams = httpParams.set('sortBy', params.sortBy);
    if (params.sortOrder) httpParams = httpParams.set('sortOrder', params.sortOrder);
    if (params.status) httpParams = httpParams.set('status', params.status);

    return this._httpClient.get<PaginatedResultModel<ArticleModel>>(`${this._baseUrl}`, {
      params: httpParams,
    });
  }
}
