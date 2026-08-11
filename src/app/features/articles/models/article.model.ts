import { ArticleStatus } from './article.enum';

export interface ArticleModel {
  id: string;
  title: string;
  description: string;

  content: string;

  summary?: string;
  status: ArticleStatus;
  slug: string;

  authorId: string;

  readTime: number;

  deletedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
