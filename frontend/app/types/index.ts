export interface Item {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  price: number;
  mrp: number;
  discount: number;
}

export interface Subcategory {
  id: string;
  name: string;
  image: string;
  items: Item[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  subcategories: Subcategory[];
}

export interface CarouselImage {
  id: string;
  image: string;
  title: string;
}
