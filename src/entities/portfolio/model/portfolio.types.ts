export interface PortfolioMeta {
  kind?: string;
  name?: string;
  input?: string;
  output?: string;
  month?: string;
  cover?: string;
  order?: number;
  draft?: boolean;
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  thumbnail?: string;
  github?: string;
  demo?: string;
  featured?: boolean;
  period?: string;
  role?: string;
  readingTime?: number;
  contentLength?: number;
}

export interface Portfolio extends PortfolioMeta {
  content: string;
}
