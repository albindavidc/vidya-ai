import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { ArticleService } from '../services/articles';
import { getInitialArticleState } from './article.state';
import { inject } from '@angular/core';
import { MessageService } from 'primeng/api';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { ArticleQueryParamsModel } from '../models/article-query-params.model';
import { ArticleStatus } from '../models/article.enum';
import { switchMap, pipe, tap } from 'rxjs';
import { tapResponse } from '@ngrx/operators';

const initialState = getInitialArticleState();

export const ArticleStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods(
    (store, articleService = inject(ArticleService), messageService = inject(MessageService)) => ({
      setPage: (page: number) => patchState(store, { page }),
      setSearch: (search: string) => patchState(store, { search }),
      setScope: (scope: 'all' | 'mine') => patchState(store, { scope, page: 1 }),
      setStatus: (status: ArticleStatus | null) => patchState(store, { status, page: 1 }),
      setSort: (sortBy: string, sortOrder: 'asc' | 'desc') =>
        patchState(store, { sortBy, sortOrder }),
      removeArticle: (id: string) =>
        patchState(store, (state) => ({
          articles: state.articles.filter((a) => a.id !== id),
          total: state.total - 1,
        })),
      loadArticles: rxMethod<ArticleQueryParamsModel>(
        pipe(
          tap(() => {
            patchState(store, {
              isLoading: true,
              error: null,
            });
          }),

          switchMap((payload) => {
            return articleService.getArticles(payload).pipe(
              tapResponse({
                next: (res) => {
                  patchState(store, {
                    articles: res.data,
                    total: res.total,
                    page: res.page,
                    limit: res.limit,
                    totalPages: res.totalPages,
                    isLoading: false,
                    error: res.data.length === 0 ? 'No articles found' : null,
                  });

                  if (res.data.length > 0) {
                    messageService.add({
                      severity: 'success',
                      summary: 'Success',
                      detail: 'Articles fetched successfully!',
                      life: 3000,
                    });
                  } else {
                    messageService.add({
                      severity: 'info',
                      summary: 'Info',
                      detail: 'No articles found.',
                      life: 3000,
                    });
                  }
                },
                error: (err: Error) => {
                  patchState(store, {
                    isLoading: false,
                    error: err.message || 'Failed to Fetch articles',
                  });
                  messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: err.message || 'Failed to Fetch articles',
                    life: 5000,
                  });
                },
              }),
            );
          }),
        ),
      ),
    }),
  ),
);
