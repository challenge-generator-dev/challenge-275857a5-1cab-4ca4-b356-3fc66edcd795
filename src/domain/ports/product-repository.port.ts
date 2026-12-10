import { Product } from '../models/product.model';
import { ProductId } from '../models/product-id.model';

export interface ProductRepository {
  findAll(): Promise<readonly Product[]>;
  findById(productId: ProductId): Promise<Product | null>;
}

export interface ProductReadOptions {
  includeUnavailable?: boolean;
  category?: string;
}

export interface ProductRepositorySnapshot {
  readonly products: readonly Product[];
  readonly loadedAt: Date;
}

export function hasProduct(
  products: readonly Product[],
  productId: ProductId,
): boolean {
  return products.some((product) => product.id === productId);
}

export function findProductInSnapshot(
  products: readonly Product[],
  productId: ProductId,
): Product | null {
  return products.find((product) => product.id === productId) ?? null;
}

export type ProductRepositoryPort = ProductRepository;
export type ProductReader = Pick<ProductRepository, 'findById'>;
export type ProductCollectionReader = Pick<ProductRepository, 'findAll'>;