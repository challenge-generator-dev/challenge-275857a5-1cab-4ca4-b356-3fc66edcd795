import { HttpErrorResponse } from '../../domain/models/http-error-response.model';
import { HttpErrorMappingPort } from '../../application/ports/http-error-mapping.port';
import { ProductErrorMapper } from '../../application/services/product-error.mapper';

/**
 * Adaptador de infraestructura que implementa el puerto de mapeo de
 * errores delegando la traducción concreta en ProductErrorMapper.
 *
 * El adaptador no conoce Express: su única responsabilidad es conectar
 * el contrato de la capa de aplicación con el mapper reutilizable. El
 * middleware HTTP decide después cómo escribir la respuesta.
 */
export class HttpErrorMappingAdapter implements HttpErrorMappingPort {
  private readonly productErrorMapper: ProductErrorMapper;

  constructor(productErrorMapper: ProductErrorMapper) {
    if (productErrorMapper === null || productErrorMapper === undefined) {
      throw new TypeError('productErrorMapper is required');
    }

    this.productErrorMapper = productErrorMapper;
  }

  map(error: unknown): HttpErrorResponse {
    return this.productErrorMapper.map(error);
  }
}

/**
 * Fábrica usada por la raíz de composición para registrar el adaptador
 * sin acoplar los consumidores a la clase concreta.
 */
export function createHttpErrorMapping(
  productErrorMapper: ProductErrorMapper,
): HttpErrorMappingPort {
  return new HttpErrorMappingAdapter(productErrorMapper);
}