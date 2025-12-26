export interface WebItem {
  id: number;
  title: string;
  developer: string;
  releaseDate: Date;
  category: string;
  version: string;
  license: string;
  logoUrl: string;
  rating: number;
  tags: string[];
  isStable: boolean;
}