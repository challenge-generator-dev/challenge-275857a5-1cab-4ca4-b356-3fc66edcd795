import { ProductId } from '../../domain/models/product-id.model';

/**
 * Contrato de entrada para validar el parámetro productId recibido por HTTP.
 * La implementación concreta normaliza el valor y rechaza identificadores
 * inválidos antes de que el adaptador invoque el caso de uso.
 */
export interface ProductRequestValidation {
  validateProductId(rawProductId: unknown): ProductId;
}

export type ProductRequestValidationPort = ProductRequestValidation;

export type ProductIdRequestValidation = Pick<
  ProductRequestValidation,
  'validateProductId'
>;

export function isProductRequestValidation(
  value: unknown,
): value is ProductRequestValidation {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Partial<ProductRequestValidation>;

  return typeof candidate.validateProductId === 'function';
}

export function requireProductRequestValidation(
  value: unknown,
): ProductRequestValidation {
  if (!isProductRequestValidation(value)) {
    throw new TypeError(
      'A ProductRequestValidation implementation with validateProductId is required',
    );
  }

  return value;
}