import { PaginationQueryParams } from '../../../shared/models/pagination-query-params.model';
import { ArticleStatus } from './article.enum';

export interface ArticleQueryParamsModel extends PaginationQueryParams {
  status?: ArticleStatus;
  scope?: 'all' | 'mine';
  authorId?: string;
}
