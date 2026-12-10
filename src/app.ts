import express, { Express } from 'express';

import { Product } from './domain/models/product.model';
import { ProductCatalogService } from './application/services/product-catalog.service';
import { ProductErrorMapper } from './application/services/product-error.mapper';
import { ProductRequestValidator } from './application/services/product-request.validator';
import { createErrorHandlerMiddleware } from './infrastructure/http/error-handler.middleware';
import { HttpErrorMappingAdapter } from './infrastructure/http/http-error-mapping.adapter';
import { createProductRouter } from './infrastructure/http/product.router';
import { InMemoryProductRepository } from './infrastructure/persistence/in-memory-product.repository';

// Catálogo semilla con nombres únicos, precios no negativos y stock entero.
export const PRODUCT_CATALOG_SEED: readonly Product[] = [
  {
    id: 'prod-001',
    name: 'Mechanical Keyboard',
    price: 129.9,
    stock: 25,
    category: 'peripherals',
  },
  {
    id: 'prod-002',
    name: 'Wireless Mouse',
    price: 59.5,
    stock: 40,
    category: 'peripherals',
  },
  {
    id: 'prod-003',
    name: '27-inch Monitor',
    price: 249,
    stock: 12,
    category: 'displays',
  },
  {
    id: 'prod-004',
    name: 'USB-C Hub',
    price: 39.9,
    stock: 60,
    category: 'accessories',
  },
  {
    id: 'prod-005',
    name: 'Laptop Stand',
    price: 45,
    stock: 0,
    category: 'accessories',
  },
  {
    id: 'prod-006',
    name: 'Noise Cancelling Headphones',
    price: 199.99,
    stock: 18,
    category: 'audio',
  },
  {
    id: 'prod-007',
    name: 'HD Webcam',
    price: 89,
    stock: 22,
    category: 'peripherals',
  },
  {
    id: 'prod-008',
    name: 'Portable SSD 1TB',
    price: 139.9,
    stock: 30,
    category: 'storage',
  },
];

export interface ApplicationContext {
  readonly app: Express;
  readonly productRepository: InMemoryProductRepository;
  readonly productCatalog: ProductCatalogService;
}

// Raíz de composición: aquí se resuelven los puertos con sus adaptadores.
export function createApplicationContext(): ApplicationContext {
  const productRepository = new InMemoryProductRepository(PRODUCT_CATALOG_SEED);
  const productCatalog = new ProductCatalogService(productRepository);
  const requestValidation = new ProductRequestValidator();
  const errorMapping = new HttpErrorMappingAdapter(new ProductErrorMapper());

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));

  const productRouter = createProductRouter({
    catalog: productCatalog,
    validation: requestValidation,
    errors: errorMapping,
  });

  app.use(productRouter);
  app.use(createErrorHandlerMiddleware(errorMapping));

  return { app, productRepository, productCatalog };
}

export function createApp(): Express {
  return createApplicationContext().app;
}