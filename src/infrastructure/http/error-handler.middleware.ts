import {
  ErrorRequestHandler,
  NextFunction,
  Request,
  Response,
} from 'express';

import { HttpErrorMappingPort } from '../../application/ports/http-error-mapping.port';
import {
  HttpErrorResponse,
  createHttpErrorResponse,
  isHttpErrorResponse,
} from '../../domain/models/http-error-response.model';

const INTERNAL_ERROR_CODE = 'INTERNAL_SERVER_ERROR';
const INTERNAL_ERROR_MESSAGE =
  'An unexpected error occurred while processing the request';

// El puerto puede implementarse con distintos nombres de método según el adaptador;
// se resuelve en tiempo de ejecución para no acoplar el middleware a una sola firma.
const MAPPER_METHOD_NAMES = [
  'mapError',
  'toHttpErrorResponse',
  'map',
  'toResponse',
  'toHttpResponse',
  'handle',
  'resolve',
] as const;

function isHttpStatus(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= 400 &&
    value <= 599
  );
}

function invokeMapper(
  errorMapping: HttpErrorMappingPort,
  error: unknown,
): unknown {
  if (typeof errorMapping === 'function') {
    return (errorMapping as unknown as (cause: unknown) => unknown)(error);
  }

  if (typeof errorMapping !== 'object' || errorMapping === null) {
    return undefined;
  }

  const candidate = errorMapping as unknown as Record<string, unknown>;

  for (const methodName of MAPPER_METHOD_NAMES) {
    const method = candidate[methodName];

    if (typeof method === 'function') {
      return (method as (cause: unknown) => unknown).call(errorMapping, error);
    }
  }

  return undefined;
}

function normalizeMappedResponse(mapped: unknown): HttpErrorResponse | null {
  if (isHttpErrorResponse(mapped)) {
    return mapped;
  }

  if (typeof mapped !== 'object' || mapped === null) {
    return null;
  }

  const candidate = mapped as Record<string, unknown>;
  const status = candidate.status ?? candidate.statusCode;

  if (!isHttpStatus(status)) {
    return null;
  }

  const response: HttpErrorResponse = {
    status,
    code:
      typeof candidate.code === 'string' && candidate.code.trim().length > 0
        ? candidate.code
        : 'HTTP_ERROR',
    message:
      typeof candidate.message === 'string' &&
      candidate.message.trim().length > 0
        ? candidate.message
        : 'The request could not be processed',
  };

  if (typeof candidate.field === 'string' && candidate.field.trim().length > 0) {
    response.field = candidate.field;
  }

  return response;
}

function internalErrorResponse(): HttpErrorResponse {
  return createHttpErrorResponse(
    500,
    INTERNAL_ERROR_CODE,
    INTERNAL_ERROR_MESSAGE,
  );
}

export class HttpErrorHandlerMiddleware {
  public readonly handle: ErrorRequestHandler;

  constructor(private readonly errorMapping: HttpErrorMappingPort) {
    this.handle = (
      error: unknown,
      _request: Request,
      response: Response,
      next: NextFunction,
    ): void => {
      if (response.headersSent) {
        next(error);
        return;
      }

      const body = this.resolveErrorResponse(error);
      response.status(body.status).json(body);
    };
  }

  private resolveErrorResponse(error: unknown): HttpErrorResponse {
    try {
      const mapped = normalizeMappedResponse(
        invokeMapper(this.errorMapping, error),
      );

      if (mapped !== null) {
        return mapped;
      }
    } catch {
      // Si el mapeador falla, el error original no debe filtrarse al cliente.
    }

    return internalErrorResponse();
  }
}

export function createErrorHandlerMiddleware(
  errorMapping: HttpErrorMappingPort,
): ErrorRequestHandler {
  return new HttpErrorHandlerMiddleware(errorMapping).handle;
}

export const createErrorHandler = createErrorHandlerMiddleware;
export const errorHandler = createErrorHandlerMiddleware;
export { HttpErrorHandlerMiddleware as ErrorHandlerMiddleware };
export default createErrorHandlerMiddleware;