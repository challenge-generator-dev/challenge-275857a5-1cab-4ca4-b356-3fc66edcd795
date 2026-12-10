export interface HttpErrorResponse {
  status: number;
  code: string;
  message: string;
  field?: string;
}

export type ClientErrorStatus = 400 | 401 | 403 | 404 | 409 | 422 | 429;
export type ServerErrorStatus = 500 | 502 | 503 | 504;
export type HttpErrorStatus = ClientErrorStatus | ServerErrorStatus;

export function createHttpErrorResponse(
  status: HttpErrorStatus,
  code: string,
  message: string,
  field?: string,
): HttpErrorResponse {
  const response: HttpErrorResponse = {
    status,
    code,
    message,
  };

  if (field !== undefined && field.trim().length > 0) {
    response.field = field;
  }

  return response;
}

export function isHttpErrorResponse(value: unknown): value is HttpErrorResponse {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.status === 'number' &&
    Number.isInteger(candidate.status) &&
    candidate.status >= 400 &&
    candidate.status <= 599 &&
    typeof candidate.code === 'string' &&
    candidate.code.length > 0 &&
    typeof candidate.message === 'string' &&
    candidate.message.length > 0 &&
    (candidate.field === undefined || typeof candidate.field === 'string')
  );
}