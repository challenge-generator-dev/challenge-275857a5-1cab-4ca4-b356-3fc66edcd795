export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
}

export interface ProductQuery {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  page: number;
  pageSize: number;
}

export interface ProductPage {
  items: Product[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export type ProductField = keyof Product;

export const PRODUCT_NUMERIC_FIELDS = ['price', 'stock'] as const;

function hasText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    hasText(candidate.id) &&
    hasText(candidate.name) &&
    typeof candidate.price === 'number' &&
    Number.isFinite(candidate.price) &&
    candidate.price >= 0 &&
    typeof candidate.stock === 'number' &&
    Number.isInteger(candidate.stock) &&
    candidate.stock >= 0 &&
    hasText(candidate.category)
  );
}

export function hasUniqueProductNames(products: readonly Product[]): boolean {
  const normalizedNames = products.map((product) => product.name.trim().toLocaleLowerCase());
  return new Set(normalizedNames).size === normalizedNames.length;
}

export function findDuplicateProductNames(products: readonly Product[]): string[] {
  const seen = new Set<string>();
  const duplicates = new Set<string>();

  for (const product of products) {
    const normalizedName = product.name.trim().toLocaleLowerCase();

    if (seen.has(normalizedName)) {
      duplicates.add(product.name);
    } else {
      seen.add(normalizedName);
    }
  }

  return [...duplicates].sort((left, right) => left.localeCompare(right));
}

export function buildProductPage(
  products: readonly Product[],
  query: ProductQuery,
  totalItems = products.length,
): ProductPage {
  if (!Number.isInteger(query.page) || query.page < 1) {
    throw new RangeError('page must be a positive integer');
  }

  if (!Number.isInteger(query.pageSize) || query.pageSize < 1) {
    throw new RangeError('pageSize must be a positive integer');
  }

  if (!Number.isInteger(totalItems) || totalItems < 0) {
    throw new RangeError('totalItems must be a non-negative integer');
  }

  return {
    items: [...products],
    page: query.page,
    pageSize: query.pageSize,
    totalItems,
    totalPages: totalItems === 0 ? 0 : Math.ceil(totalItems / query.pageSize),
  };
}