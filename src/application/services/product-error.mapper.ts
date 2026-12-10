// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  CatalogError,
  InvalidProductIdError,
  ProductNotFoundError,
} from '../../domain/errors/catalog.errors';
import {
  createHttpErrorResponse,
  HttpErrorResponse,
} from '../../domain/models/http-error-response.model';

/**
 * Traduce errores de dominio y errores desconocidos al modelo de error HTTP.
 */
export class ProductErrorMapper {
  mapError(error: unknown): HttpErrorResponse {
    throw new Error('TODO(reto): mapError');
  }

  map(error: unknown): HttpErrorResponse {
    throw new Error('TODO(reto): map');
  }

  private mapCatalogError(error: CatalogError): HttpErrorResponse {
    throw new Error('TODO(reto): mapCatalogError');
  }

  private mapUnknownError(): HttpErrorResponse {
    throw new Error('TODO(reto): mapUnknownError');
  }
}