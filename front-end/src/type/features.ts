// Image format interface
export interface ImageFormat {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  path: null | string;
  width: number;
  height: number;
  size: number;
  sizeInBytes: number;
  url: string;
}

// Icon/Image interface
export interface Icon {
  id: number;
  documentId: string;
  name: string;
  alternativeText: string | null;
  caption: string | null;
  width: number | null;
  height: number | null;
  formats: {
    thumbnail: ImageFormat;
    medium?: ImageFormat;
    small?: ImageFormat;
    large?: ImageFormat;
    // [key: string]: ImageFormat;
  } | null;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: null | string;
  provider: string;
  provider_metadata: null | string| number | boolean | undefined;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Feature item interface
export interface FeatureItem {
  id: number;
  documentId: string;
  tittle: string; // Note: 'tittle' appears to be a typo, should likely be 'title'
  discription: string; // Note: 'discription' appears to be a typo, should likely be 'description'
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  icon: Icon;
}

// Pagination interface
export interface Pagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

// Meta data interface
export interface Meta {
  pagination: Pagination;
}

// Main API response interface
export interface FeaturesResponse {
  data: FeatureItem[];
  meta: Meta;
}