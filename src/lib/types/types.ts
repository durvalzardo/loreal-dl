import type {
  BlurParams,
  FadeParams,
  FlyParams,
  ScaleParams,
  SlideParams
} from 'svelte/transition';

export type ParamsType = FadeParams | BlurParams | FlyParams | SlideParams | ScaleParams;

export type DirectusFile = {
  id: number;
  directus_files_id: string;
};

export type Brand = {
  id: number;
  name: string;
  logo: string;
  slug?: string;
  source?: number;
  pillars: DirectusFile[];
  arrivals: DirectusFile[];
  golden_rules: DirectusFile[];
  created_at: string;
  updated_at: string;
};

export type Channel = {
  id: number;
  name: string;
  image: string;
};

export type Collections = {
  collection: string;
  seq: number;
};

export type ContentCategory = {
  id: number;
  name: string;
  image: string;
};

export type Banner = {
  date_created: string;
  id: number;
  image: string;
  link: string;
  name: string;
  position: 'header' | 'secondary';
  status: string;
};

export type ContentPost = {
  id: number;
  status: string;
  title: string;
  category: number;
  content?: string;
  hero?: string;
  format: string;
  slug?: string;
  files: DirectusFile[];
  date_created: string;
  date_updated: string;
  user_created: string;
};

export type Faq = {
  id: number;
  question: string;
  answer: string;
};

export type Notification = {
  id: number;
  text: string;
  link?: string;
};

export type Place = {
  id: number;
  title: string;
  description?: string;
  image: string;
  product_place: {
    id: number;
    name: string;
    image?: string;
  };
};

export type Planogram = {
  id: number;
  brand: { id: number };
  channels: Channel[];
  images: DirectusFile[];
  planograms: DirectusFile[];
  share?: string;
  sizes: {
    id: number;
    planograms_id: number;
    product_sizes_id: number;
  }[];
  title: string;
  type: string;
  vertical: Vertical;
};

export type ProductFamily = {
  id: number;
  name: string;
  brand: number;
  image: string;
};

export type ProductMix = {
  id: number;
  brand: number;
  family: number;
  vertical: number;
  type: number;
  ean: string;
  description: string;
  sizes: number[];
  channels: number[];
};

export type MenuItem = {
  id: number;
  name: string;
  url: string;
  children: MenuItem[];
  hasChildren?: boolean;
};

export type Vertical = {
  id: number;
  name: string;
  image: string;
};

export type Size = {
  id: number;
  size: string;
};

export type PLV = {
  brand: number;
  date_created: string;
  description: string;
  id: number;
  image: string;
  title: string;
  type: 'images' | 'text';
};

export type Profile = {
  id: number;
  role: string;
};

export type Company = {
  cnpj: string;
  name: string;
  size: number;
  vertical: number;
};

export type Form = {
  id: number;
  name: string;
  link: string;
};

export type Mix = {
  id: number;
  brand: number;
  ean: string;
  description: string;
  family: number;
  category: number;
  vertical: number;
  type: number;
};

export type MixCategory = {
  id: number;
  name: string;
};

export type MixFamily = {
  id: number;
  brand: number;
  name: string;
  image: string;
};
