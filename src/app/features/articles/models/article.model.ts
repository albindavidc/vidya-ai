import { ArticleStatus } from './article.enum';

export interface ArticleModel {
  id: string;
  title: string;
  description: string;

  content: string;
  coverImages: string[];
  status: ArticleStatus;
  authorId: string;

  slug: string;
  viewCount: number;
  readTime: number;

  deletedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
