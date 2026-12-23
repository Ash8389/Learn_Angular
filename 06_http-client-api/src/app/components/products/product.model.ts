export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  brand: string;
  isDeleted: boolean;
  deletedOn: any;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}
