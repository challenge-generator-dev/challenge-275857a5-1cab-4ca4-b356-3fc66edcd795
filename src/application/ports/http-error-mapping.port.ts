import { HttpErrorResponse } from '../../domain/models/http-error-response.model';

/**
 * Puerto de salida que traduce cualquier fallo de la aplicación al
 * contrato HTTP expuesto por la API.
 *
 * La capa de aplicación declara la necesidad de convertir errores en
 * respuestas, pero no conoce Express ni decide cómo se serializa la
 * respuesta. Los adaptadores de infraestructura implementan este puerto
 * y delegan la clasificación concreta del error.
 */
export interface HttpErrorMappingPort {
  /**
   * Convierte un error arbitrario en una respuesta HTTP estable.
   * Las implementaciones no deben lanzar: ante un error desconocido
   * devuelven una respuesta 500 con un código genérico.
   */
  map(error: unknown): HttpErrorResponse;
}

/** Nombre corto utilizado por la composición de adaptadores HTTP. */
export type HttpErrorMapping = HttpErrorMappingPort;

export type ErrorToHttpResponseMapper = HttpErrorMappingPort;

/**
 * Permite verificar en tiempo de ejecución que un colaborador cumple
 * el contrato antes de registrarlo en la raíz de composición.
 */
export function isHttpErrorMappingPort(
  value: unknown,
): value is HttpErrorMappingPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Partial<HttpErrorMappingPort>;

  return typeof candidate.map === 'function';
}