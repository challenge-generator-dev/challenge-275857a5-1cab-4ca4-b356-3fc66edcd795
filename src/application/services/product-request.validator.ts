// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { InvalidProductIdError } from '../../domain/errors/catalog.errors';
import {
  normalizeProductId,
  ProductId,
} from '../../domain/models/product-id.model';
import { ProductRequestValidationPort } from '../ports/product-request-validation.port';

/**
 * Valida los identificadores de producto que llegan desde la capa HTTP.
 */
export class ProductRequestValidator implements ProductRequestValidationPort {
  validateProductId(productId: unknown): ProductId {
    throw new Error('TODO(reto): validateProductId');
  }
}