export type ProductId = string;

export const PRODUCT_ID_FIELD = 'productId' as const;
export const PRODUCT_ID_MAX_LENGTH = 120;

export function normalizeProductId(value: unknown): ProductId {
  return typeof value === 'string' ? value.trim() : '';
}

export function isValidProductId(value: unknown): value is ProductId {
  if (typeof value !== 'string') {
    return false;
  }

  const normalized = value.trim();

  return (
    normalized.length > 0 &&
    normalized.length <= PRODUCT_ID_MAX_LENGTH &&
    !/\s/.test(normalized)
  );
}

export function requireProductId(value: unknown): ProductId {
  const productId = normalizeProductId(value);

  if (!isValidProductId(productId)) {
    throw new TypeError(
      `productId must be a non-empty identifier of at most ${PRODUCT_ID_MAX_LENGTH} characters without whitespace`,
    );
  }

  return productId;
}

export function isSameProductId(left: ProductId, right: ProductId): boolean {
  return normalizeProductId(left) === normalizeProductId(right);
}