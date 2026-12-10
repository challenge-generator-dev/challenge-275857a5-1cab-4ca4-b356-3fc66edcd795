// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { NextFunction, Request, Response, Router } from 'express';
import { HttpErrorMapping } from '../../application/ports/http-error-mapping.port';
import { ProductCatalog } from '../../application/ports/product-catalog.port';
import { ProductRequestValidation } from '../../application/ports/product-request-validation.port';
import { HttpErrorResponse } from '../../domain/models/http-error-response.model';

export interface ProductRouterDependencies {
  catalog: ProductCatalog;
  validation: ProductRequestValidation;
  errors: HttpErrorMapping;
}

export function createProductRouter(deps: ProductRouterDependencies): Router {
  const router = Router();

  router.get(
    '/products',
    (request: Request, response: Response, next: NextFunction) => {
      throw new Error('TODO(reto): get');
    },
  );

  router.get(
    '/products/:productId',
    (request: Request, response: Response, next: NextFunction) => {
      throw new Error('TODO(reto): get');
    },
  );

  router.use(
    (
      error: unknown,
      _request: Request,
      response: Response,
      next: NextFunction,
    ) => {
      throw new Error('TODO(reto): use');
    },
  );

  return router;
}