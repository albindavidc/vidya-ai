import { ArticleStatus } from './article.enum';

export interface ArticleModel {
  id: string;
  title: string;
  description: string;

  content: string;
  coverImages: string[];
  summary?: string;
  status: ArticleStatus;
  slug: string;

  authorId: string;
  viewCount: number;
  readTime: number;

  deletedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
