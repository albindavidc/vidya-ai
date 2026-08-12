import { ArticleModel } from '../models/article.model';
import { ArticleStatus } from '../models/article.enum';

export interface ArticleState {
  articles: ArticleModel[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;
  status: ArticleStatus | null;
  scope: 'all' | 'mine';
  search: string;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

export const getInitialArticleState = (): ArticleState => {
  return {
    articles: [],
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
    isLoading: false,
    error: null,
    status: null,
    scope: 'all',
    search: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  };
};
