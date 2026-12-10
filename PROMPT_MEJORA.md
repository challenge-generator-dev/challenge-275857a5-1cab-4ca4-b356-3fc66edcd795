# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/infrastructure/persistence/in-memory-product.repository.ts` — La pieza p1 (adaptador de lectura del catálogo con filtrado y paginación, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/services/product-request.validator.ts` — La pieza p2 (validación y normalización de entradas HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/services/product-error.mapper.ts` — La pieza p3 (mapeo centralizado y seguro de errores HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/services/product-catalog.service.ts` — La pieza p4 (casos de uso del catálogo mediante puertos, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/product.router.ts` — La pieza p5 (composición de endpoints Express y manejo centralizado de errores, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Boilerplate del stack que falta

Sin esto no compila ni arranca. Es andamiaje, no toca nada de lo pedagogico:

- **src/app.spec.ts** — Jest vive dentro de este componente: sin al menos un test real que la use, la tecnologia queda declarada pero sin practicarse y el proyecto no tiene nada que correr.

### Archivos que la arquitectura del reto declara y no estan

Creálos con implementacion real, en la capa que les corresponde:

- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/acceptance/f3.test.ts`

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
Construir endpoints REST con validacion y manejo de errores

### Misión / candidato
Exponer el catalogo de productos

### Reto
- Tema: Construccion de APIs REST con Express
- Seniority: advanced-l2
- Tipo: practical
- Título: Exposición de Catálogo de Productos
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Definición de Endpoints — objetivo: Definir los endpoints necesarios para exponer el catálogo de productos. — entregable (NO resolver): Contrato documentado de GET /products y GET /products/:productId, acompañado del adaptador de lectura en memoria que fija el comportamiento básico del catálogo.
- Fase 2: Implementación de Validaciones — objetivo: Implementar las validaciones necesarias para los endpoints definidos. — entregable (NO resolver): Código que implementa las validaciones y manejo de errores.
- Fase 3: Exposición del Catálogo — objetivo: Exponer el catálogo de productos a través de los endpoints definidos. — entregable (NO resolver): Código que expone el catálogo de productos a través de los endpoints definidos.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "express": "4.22.3"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/domain/models/product.model.ts ===
export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
}

export interface ProductQuery {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  page: number;
  pageSize: number;
}

export interface ProductPage {
  items: Product[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export type ProductField = keyof Product;

export const PRODUCT_NUMERIC_FIELDS = ['price', 'stock'] as const;

function hasText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    hasText(candidate.id) &&
    hasText(candidate.name) &&
    typeof candidate.price === 'number' &&
    Number.isFinite(candidate.price) &&
    candidate.price >= 0 &&
    typeof candidate.stock === 'number' &&
    Number.isInteger(candidate.stock) &&
    candidate.stock >= 0 &&
    hasText(candidate.category)
  );
}

export function hasUniqueProductNames(products: readonly Product[]): boolean {
  const normalizedNames = products.map((product) => product.name.trim().toLocaleLowerCase());
  return new Set(normalizedNames).size === normalizedNames.length;
}

export function findDuplicateProductNames(products: readonly Product[]): string[] {
  const seen = new Set<string>();
  const duplicates = new Set<string>();

  for (const product of products) {
    const normalizedName = product.name.trim().toLocaleLowerCase();

    if (seen.has(normalizedName)) {
      duplicates.add(product.name);
    } else {
      seen.add(normalizedName);
    }
  }

  return [...duplicates].sort((left, right) => left.localeCompare(right));
}

export function buildProductPage(
  products: readonly Product[],
  query: ProductQuery,
  totalItems = products.length,
): ProductPage {
  if (!Number.isInteger(query.page) || query.page < 1) {
    throw new RangeError('page must be a positive integer');
  }

  if (!Number.isInteger(query.pageSize) || query.pageSize < 1) {
    throw new RangeError('pageSize must be a positive integer');
  }

  if (!Number.isInteger(totalItems) || totalItems < 0) {
    throw new RangeError('totalItems must be a non-negative integer');
  }

  return {
    items: [...products],
    page: query.page,
    pageSize: query.pageSize,
    totalItems,
    totalPages: totalItems === 0 ? 0 : Math.ceil(totalItems / query.pageSize),
  };
}

// === ARCHIVO: src/domain/models/product-id.model.ts ===
export type ProductId = string;

export const PRODUCT_ID_FIELD = 'productId' as const;
export const PRODUCT_ID_MAX_LENGTH = 120;

export function normalizeProductId(value: unknown): ProductId {
  return typeof value === 'string' ? value.trim() : '';
}

export function isValidProductId(value: unknown): value is ProductId {
  if (typeof value !== 'string') {
    return false;
  }

  const normalized = value.trim();

  return (
    normalized.length > 0 &&
    normalized.length <= PRODUCT_ID_MAX_LENGTH &&
    !/\s/.test(normalized)
  );
}

export function requireProductId(value: unknown): ProductId {
  const productId = normalizeProductId(value);

  if (!isValidProductId(productId)) {
    throw new TypeError(
      `productId must be a non-empty identifier of at most ${PRODUCT_ID_MAX_LENGTH} characters without whitespace`,
    );
  }

  return productId;
}

export function isSameProductId(left: ProductId, right: ProductId): boolean {
  return normalizeProductId(left) === normalizeProductId(right);
}

// === ARCHIVO: src/domain/models/http-error-response.model.ts ===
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

// === ARCHIVO: src/domain/errors/catalog.errors.ts ===
import { ProductId } from '../models/product-id.model';

export type CatalogErrorCode =
  | 'PRODUCT_NOT_FOUND'
  | 'INVALID_PRODUCT_ID'
  | 'INVALID_PRODUCT_QUERY'
  | 'DUPLICATE_PRODUCT_NAME'
  | 'INVALID_PRODUCT_PRICE'
  | 'INVALID_PRODUCT_STOCK';

export interface CatalogErrorOptions {
  field?: string;
  details?: Readonly<Record<string, unknown>>;
}

export abstract class CatalogError extends Error {
  readonly code: CatalogErrorCode;
  readonly field?: string;
  readonly details: Readonly<Record<string, unknown>>;

  protected constructor(
    code: CatalogErrorCode,
    message: string,
    options: CatalogErrorOptions = {},
  ) {
    super(message);
    this.name = new.target.name;
    this.code = code;
    this.field = options.field;
    this.details = Object.freeze({ ...(options.details ?? {}) });
    Object.setPrototypeOf(this, new.target.prototype);
  }

  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      field: this.field,
      details: this.details,
    };
  }
}

export abstract class CatalogValidationError extends CatalogError {
  readonly value: unknown;

  protected constructor(
    code: CatalogErrorCode,
    message: string,
    value: unknown,
    options: CatalogErrorOptions = {},
  ) {
    super(code, message, options);
    this.value = value;
  }
}

export class ProductNotFoundError extends CatalogError {
  readonly productId: ProductId;

  constructor(productId: ProductId = '') {
    super('PRODUCT_NOT_FOUND', `Product with id "${productId}" was not found`, {
      details: { productId },
    });
    this.productId = productId;
  }
}

export class InvalidProductIdError extends CatalogValidationError {
  readonly productId: unknown;

  constructor(productId: unknown = '', message?: string) {
    super(
      'INVALID_PRODUCT_ID',
      message ?? 'productId must be a non-empty valid identifier',
      productId,
      {
        field: 'productId',
        details: { productId },
      },
    );
    this.productId = productId;
  }
}

export class InvalidProductQueryError extends CatalogValidationError {
  readonly queryField: string;

  constructor(field: string, value?: unknown, message?: string) {
    super(
      'INVALID_PRODUCT_QUERY',
      message ?? `The value supplied for "${field}" is invalid`,
      value,
      {
        field,
        details: { field, value },
      },
    );
    this.queryField = field;
  }
}

export class DuplicateProductNameError extends CatalogValidationError {
  readonly productName: string;

  constructor(productName: string, message?: string) {
    super(
      'DUPLICATE_PRODUCT_NAME',
      message ?? `A product named "${productName}" already exists`,
      productName,
      {
        field: 'name',
        details: { productName },
      },
    );
    this.productName = productName;
  }
}

export class InvalidProductPriceError extends CatalogValidationError {
  readonly price: unknown;
  readonly productName?: string;

  constructor(price: unknown, productNameOrMessage?: string, message?: string) {
    const productName =
      message === undefined && productNameOrMessage !== undefined
        ? undefined
        : productNameOrMessage;
    const resolvedMessage =
      message ??
      (productNameOrMessage !== undefined && message === undefined
        ? productNameOrMessage
        : 'Product price must be a finite non-negative number');

    super('INVALID_PRODUCT_PRICE', resolvedMessage, price, {
      field: 'price',
      details: { price, productName },
    });
    this.price = price;
    this.productName = productName;
  }
}

export class InvalidProductStockError extends CatalogValidationError {
  readonly stock: unknown;

  constructor(stock: unknown, message?: string) {
    super(
      'INVALID_PRODUCT_STOCK',
      message ?? 'Product stock must be a non-negative integer',
      stock,
      {
        field: 'stock',
        details: { stock },
      },
    );
    this.stock = stock;
  }
}

export function isCatalogError(error: unknown): error is CatalogError {
  return error instanceof CatalogError;
}

export function isCatalogValidationError(
  error: unknown,
): error is CatalogValidationError {
  return error instanceof CatalogValidationError;
}

export {
  CatalogValidationError as ValidationError,
  ProductNotFoundError as ProductDoesNotExistError,
  DuplicateProductNameError as ProductAlreadyExistsError,
};

// === ARCHIVO: src/domain/ports/product-repository.port.ts ===
import { Product } from '../models/product.model';
import { ProductId } from '../models/product-id.model';

export interface ProductRepository {
  findAll(): Promise<readonly Product[]>;
  findById(productId: ProductId): Promise<Product | null>;
}

export interface ProductReadOptions {
  includeUnavailable?: boolean;
  category?: string;
}

export interface ProductRepositorySnapshot {
  readonly products: readonly Product[];
  readonly loadedAt: Date;
}

export function hasProduct(
  products: readonly Product[],
  productId: ProductId,
): boolean {
  return products.some((product) => product.id === productId);
}

export function findProductInSnapshot(
  products: readonly Product[],
  productId: ProductId,
): Product | null {
  return products.find((product) => product.id === productId) ?? null;
}

export type ProductRepositoryPort = ProductRepository;
export type ProductReader = Pick<ProductRepository, 'findById'>;
export type ProductCollectionReader = Pick<ProductRepository, 'findAll'>;

// === ARCHIVO: src/application/ports/product-catalog.port.ts ===
import {
  Product,
  ProductPage,
  ProductQuery,
} from '../../domain/models/product.model';
import { ProductId } from '../../domain/models/product-id.model';

export interface ProductCatalogPort {
  listProducts(query: ProductQuery): Promise<ProductPage>;
  getProductById(productId: ProductId): Promise<Product>;
}

export interface ProductCatalogCapabilities {
  supportsFiltering: boolean;
  supportsPagination: boolean;
  supportsLookupById: boolean;
}

export const DEFAULT_PRODUCT_CATALOG_CAPABILITIES: Readonly<ProductCatalogCapabilities> =
  Object.freeze({
    supportsFiltering: true,
    supportsPagination: true,
    supportsLookupById: true,
  });

export function isProductCatalogPort(value: unknown): value is ProductCatalogPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Partial<ProductCatalogPort>;

  return (
    typeof candidate.listProducts === 'function' &&
    typeof candidate.getProductById === 'function'
  );
}

export type ProductCatalog = ProductCatalogPort;
export type ProductCatalogUseCase = ProductCatalogPort;
export type ProductQueryUseCase = Pick<ProductCatalogPort, 'listProducts'>;
export type ProductLookupUseCase = Pick<ProductCatalogPort, 'getProductById'>;

// === ARCHIVO: src/application/services/product-catalog.service.ts ===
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

// === ARCHIVO: src/infrastructure/http/product.router.ts ===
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

// === ARCHIVO: src/application/ports/product-request-validation.port.ts ===
import { ProductId } from '../../domain/models/product-id.model';

/**
 * Contrato de entrada para validar el parámetro productId recibido por HTTP.
 * La implementación concreta normaliza el valor y rechaza identificadores
 * inválidos antes de que el adaptador invoque el caso de uso.
 */
export interface ProductRequestValidation {
  validateProductId(rawProductId: unknown): ProductId;
}

export type ProductRequestValidationPort = ProductRequestValidation;

export type ProductIdRequestValidation = Pick<
  ProductRequestValidation,
  'validateProductId'
>;

export function isProductRequestValidation(
  value: unknown,
): value is ProductRequestValidation {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Partial<ProductRequestValidation>;

  return typeof candidate.validateProductId === 'function';
}

export function requireProductRequestValidation(
  value: unknown,
): ProductRequestValidation {
  if (!isProductRequestValidation(value)) {
    throw new TypeError(
      'A ProductRequestValidation implementation with validateProductId is required',
    );
  }

  return value;
}

// === ARCHIVO: src/application/ports/http-error-mapping.port.ts ===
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

// === ARCHIVO: src/infrastructure/http/http-error-mapping.adapter.ts ===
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

// === ARCHIVO: src/infrastructure/http/error-handler.middleware.ts ===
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

// === ARCHIVO: src/infrastructure/persistence/in-memory-product.repository.ts ===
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

// === ARCHIVO: src/application/services/product-request.validator.ts ===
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

// === ARCHIVO: src/application/services/product-error.mapper.ts ===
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

// === ARCHIVO: src/app.ts ===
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

// === ARCHIVO: src/server.ts ===
import { createServer, Server } from 'http';
import { Express } from 'express';

import { createApp } from './app';

export const DEFAULT_PORT = 3000;
export const DEFAULT_HOST = '0.0.0.0';

const MIN_PORT = 0;
const MAX_PORT = 65535;

export interface HttpServerOptions {
  readonly port?: number;
  readonly host?: string;
  readonly app?: Express;
}

export function resolvePort(rawPort: string | undefined = process.env.PORT): number {
  if (rawPort === undefined || rawPort.trim() === '') {
    return DEFAULT_PORT;
  }

  const port = Number(rawPort);

  if (!Number.isInteger(port) || port < MIN_PORT || port > MAX_PORT) {
    throw new RangeError(
      `Invalid HTTP port "${rawPort}". Expected an integer between ${MIN_PORT} and ${MAX_PORT}.`,
    );
  }

  return port;
}

export function resolveHost(rawHost: string | undefined = process.env.HOST): string {
  if (rawHost === undefined || rawHost.trim() === '') {
    return DEFAULT_HOST;
  }

  return rawHost.trim();
}

// El servidor recibe la aplicación ya compuesta; no conoce los casos de uso.
export function startServer(options: HttpServerOptions = {}): Server {
  const app = options.app ?? createApp();
  const port = options.port ?? resolvePort();
  const host = options.host ?? resolveHost();

  const server = createServer(app);

  server.once('error', (error: NodeJS.ErrnoException) => {
    console.error(`[server] HTTP server error: ${error.message}`);
  });

  server.listen(port, host, () => {
    const address = server.address();
    const boundPort =
      typeof address === 'object' && address !== null ? address.port : port;
    const displayHost = host === DEFAULT_HOST ? 'localhost' : host;

    console.log(
      `[server] Product catalog API listening on http://${displayHost}:${boundPort}`,
    );
  });

  return server;
}

// === ARCHIVO: src/main.ts ===
import { Server } from 'http';

import { startServer } from './server';

const SHUTDOWN_TIMEOUT_MS = 10_000;

// Punto de entrada del proceso: delega el arranque y registra el cierre ordenado.
export function bootstrap(): Server {
  const server = startServer();

  const shutdown = (signal: NodeJS.Signals): void => {
    console.log(`[server] Received ${signal}. Closing HTTP server...`);

    const forcedExit = setTimeout(() => {
      console.error('[server] Forced shutdown after timeout.');
      process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS);
    forcedExit.unref();

    server.close((error?: Error) => {
      clearTimeout(forcedExit);

      if (error !== undefined) {
        console.error(`[server] Error while closing HTTP server: ${error.message}`);
        process.exitCode = 1;
      }

      process.exit();
    });
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));

  return server;
}

bootstrap();
```
