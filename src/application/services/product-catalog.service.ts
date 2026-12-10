// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductNotFoundError } from '../../domain/errors/catalog.errors';
import {
  buildProductPage,
  Product,
  ProductPage,
  ProductQuery,
} from '../../domain/models/product.model';
import { ProductId } from '../../domain/models/product-id.model';
import { ProductRepository } from '../../domain/ports/product-repository.port';
import { ProductCatalog } from '../ports/product-catalog.port';

export class ProductCatalogService implements ProductCatalog {
  constructor(private readonly productRepository: ProductRepository) {}

  async listProducts(query: ProductQuery): Promise<ProductPage> {
    throw new Error('TODO(reto): listProducts');
  }

  async getProduct(productId: string): Promise<Product> {
    throw new Error('TODO(reto): getProduct');
  }

  async getProductById(productId: ProductId): Promise<Product> {
    throw new Error('TODO(reto): getProductById');
  }

  private filterProducts(
    products: readonly Product[],
    query: ProductQuery,
  ): Product[] {
    throw new Error('TODO(reto): filterProducts');
  }
}