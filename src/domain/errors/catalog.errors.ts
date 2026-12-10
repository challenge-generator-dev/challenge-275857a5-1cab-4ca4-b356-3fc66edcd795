import { ProductId } from '../models/product-id.model';

export type CatalogErrorCode =
  | 'PRODUCT_NOT_FOUND'
  | 'INVALID_PRODUCT_ID'
  | 'INVALID_PRODUCT_QUERY'
  | 'DUPLICATE_PRODUCT_NAME'
  | 'INVALID_PRODUCT_PRICE'
  | 'INVALID_PRODUCT_STOCK';

export interface CatalogErrorOptions {
  field?: string;
  details?: Readonly<Record<string, unknown>>;
}

export abstract class CatalogError extends Error {
  readonly code: CatalogErrorCode;
  readonly field?: string;
  readonly details: Readonly<Record<string, unknown>>;

  protected constructor(
    code: CatalogErrorCode,
    message: string,
    options: CatalogErrorOptions = {},
  ) {
    super(message);
    this.name = new.target.name;
    this.code = code;
    this.field = options.field;
    this.details = Object.freeze({ ...(options.details ?? {}) });
    Object.setPrototypeOf(this, new.target.prototype);
  }

  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      field: this.field,
      details: this.details,
    };
  }
}

export abstract class CatalogValidationError extends CatalogError {
  readonly value: unknown;

  protected constructor(
    code: CatalogErrorCode,
    message: string,
    value: unknown,
    options: CatalogErrorOptions = {},
  ) {
    super(code, message, options);
    this.value = value;
  }
}

export class ProductNotFoundError extends CatalogError {
  readonly productId: ProductId;

  constructor(productId: ProductId = '') {
    super('PRODUCT_NOT_FOUND', `Product with id "${productId}" was not found`, {
      details: { productId },
    });
    this.productId = productId;
  }
}

export class InvalidProductIdError extends CatalogValidationError {
  readonly productId: unknown;

  constructor(productId: unknown = '', message?: string) {
    super(
      'INVALID_PRODUCT_ID',
      message ?? 'productId must be a non-empty valid identifier',
      productId,
      {
        field: 'productId',
        details: { productId },
      },
    );
    this.productId = productId;
  }
}

export class InvalidProductQueryError extends CatalogValidationError {
  readonly queryField: string;

  constructor(field: string, value?: unknown, message?: string) {
    super(
      'INVALID_PRODUCT_QUERY',
      message ?? `The value supplied for "${field}" is invalid`,
      value,
      {
        field,
        details: { field, value },
      },
    );
    this.queryField = field;
  }
}

export class DuplicateProductNameError extends CatalogValidationError {
  readonly productName: string;

  constructor(productName: string, message?: string) {
    super(
      'DUPLICATE_PRODUCT_NAME',
      message ?? `A product named "${productName}" already exists`,
      productName,
      {
        field: 'name',
        details: { productName },
      },
    );
    this.productName = productName;
  }
}

export class InvalidProductPriceError extends CatalogValidationError {
  readonly price: unknown;
  readonly productName?: string;

  constructor(price: unknown, productNameOrMessage?: string, message?: string) {
    const productName =
      message === undefined && productNameOrMessage !== undefined
        ? undefined
        : productNameOrMessage;
    const resolvedMessage =
      message ??
      (productNameOrMessage !== undefined && message === undefined
        ? productNameOrMessage
        : 'Product price must be a finite non-negative number');

    super('INVALID_PRODUCT_PRICE', resolvedMessage, price, {
      field: 'price',
      details: { price, productName },
    });
    this.price = price;
    this.productName = productName;
  }
}

export class InvalidProductStockError extends CatalogValidationError {
  readonly stock: unknown;

  constructor(stock: unknown, message?: string) {
    super(
      'INVALID_PRODUCT_STOCK',
      message ?? 'Product stock must be a non-negative integer',
      stock,
      {
        field: 'stock',
        details: { stock },
      },
    );
    this.stock = stock;
  }
}

export function isCatalogError(error: unknown): error is CatalogError {
  return error instanceof CatalogError;
}

export function isCatalogValidationError(
  error: unknown,
): error is CatalogValidationError {
  return error instanceof CatalogValidationError;
}

export {
  CatalogValidationError as ValidationError,
  ProductNotFoundError as ProductDoesNotExistError,
  DuplicateProductNameError as ProductAlreadyExistsError,
};