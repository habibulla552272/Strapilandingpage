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

export interface Image {
  id: number;
  documentId: string;
  name: string;
  alternativeText?: string | null;
  caption?: string | null;
  width: number;
  height: number;
  formats: {
    thumbnail: ImageFormat;
    medium?: ImageFormat;
    small?: ImageFormat;
    large?: ImageFormat;
  };
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl?: string | null;
  provider: string;
  provider_metadata?: string | null |number |boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface DataItem {
  id: number;
  documentId: string;
  discription?: string;
  text?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  button1?: string;
  button2?: string;
  image?: Image | null;
  icon1?: Image | null;
  icon2?: Image | null;
  images?: Image | null;
}

export interface ApiResponse {
  data: DataItem[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}