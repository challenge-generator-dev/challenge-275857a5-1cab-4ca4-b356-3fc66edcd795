import {
  Product,
  ProductPage,
  ProductQuery,
} from '../../domain/models/product.model';
import { ProductId } from '../../domain/models/product-id.model';

export interface ProductCatalogPort {
  listProducts(query: ProductQuery): Promise<ProductPage>;
  getProductById(productId: ProductId): Promise<Product>;
}

export interface ProductCatalogCapabilities {
  supportsFiltering: boolean;
  supportsPagination: boolean;
  supportsLookupById: boolean;
}

export const DEFAULT_PRODUCT_CATALOG_CAPABILITIES: Readonly<ProductCatalogCapabilities> =
  Object.freeze({
    supportsFiltering: true,
    supportsPagination: true,
    supportsLookupById: true,
  });

export function isProductCatalogPort(value: unknown): value is ProductCatalogPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Partial<ProductCatalogPort>;

  return (
    typeof candidate.listProducts === 'function' &&
    typeof candidate.getProductById === 'function'
  );
}

export type ProductCatalog = ProductCatalogPort;
export type ProductCatalogUseCase = ProductCatalogPort;
export type ProductQueryUseCase = Pick<ProductCatalogPort, 'listProducts'>;
export type ProductLookupUseCase = Pick<ProductCatalogPort, 'getProductById'>;