export interface Snippet {
  id?: number;
  title: string;
  language: string;
  code: string;
  tags: string[];
  is_public?: boolean;
}