import { Product } from '../../domain/models/product.model';
import { ProductId } from '../../domain/models/product-id.model';
import { ProductRepository } from '../../domain/ports/product-repository.port';

/**
 * Adaptador de persistencia en memoria para el catalogo de productos.
 *
 * El catalogo semilla se recibe por constructor para mantener la raiz de
 * composicion como unico lugar donde se arma el estado inicial.
 */
export class InMemoryProductRepository implements ProductRepository {
  constructor(initialProducts: readonly Product[] = []) {
    // TODO(reto): conservar la semilla recibida en el almacenamiento interno.
    void initialProducts;
  }

  async findAll(): Promise<readonly Product[]> {
    // TODO(reto): devolver el catalogo completo almacenado en memoria.
    return [];
  }

  async findById(productId: ProductId): Promise<Product | null> {
    // TODO(reto): buscar el producto por identificador y devolver null cuando no exista.
    return null;
  }
}