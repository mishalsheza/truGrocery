import type { Product } from "../types/product";

const BASE_URL = "https://dummyjson.com/products/category/groceries";

interface ProductsResponse {
  products: Product[];
}

export async function fetchGroceries(): Promise<Product[]> {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch grocery products.");
  }

  const data: ProductsResponse = await response.json();

  return data.products;
}