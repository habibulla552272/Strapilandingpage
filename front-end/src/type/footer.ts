export interface LogoImage {
  id: number;
  documentId: string;
  name: string;
  alternativeText: string | null;
  caption: string | null;
  width: number;
  height: number;
  formats: {
    thumbnail: ImageFormat;
    medium: ImageFormat;
    small: ImageFormat;
    large: ImageFormat;
  };
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: null | string;
  provider: string;
  provider_metadata: null |string |number|boolean|undefined;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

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

export interface FooterItem {
  id: number;
  documentId: string;
  tittle: string | null; // Note: 'tittle' appears to be a typo for 'title'
  discription: string | null; // Note: 'discription' appears to be a typo for 'description'
  text: string | null; // Contains comma-separated string like "mybook,create book,my orders,profile"
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  logo: LogoImage | null;
}

export type FooterData = FooterItem[];