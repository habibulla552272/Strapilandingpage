export interface LogoImage {
  id: number;
  documentId: string;
  name: string;
  alternativeText: string | null;
  caption: string | null;
  width: number | null;
  height: number | null;
  formats: null | string | number |undefined |boolean;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
  provider: string;
  provider_metadata: null | string | number |undefined |boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface NavigationItem {
  id: number;
  documentId: string;
  list: string; 
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  logo: LogoImage;
}