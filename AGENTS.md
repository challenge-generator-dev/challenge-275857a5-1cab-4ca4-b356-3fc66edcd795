# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Exposición de Catálogo de Productos**.

| | |
|---|---|
| Tema | Construccion de APIs REST con Express |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript / Express 4 |
| Patron arquitectonico | hexagonal/clean con puertos de entrada y salida, adaptadores HTTP y persistencia en memoria, casos de uso independientes de Express e inyección manual de dependencias en la raíz de composición |
| Tiempo estimado | 8 horas |

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- express 4.22.3
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Definición de Endpoints**: Contrato documentado de GET /products y GET /products/:productId, acompañado del adaptador de lectura en memoria que fija el comportamiento básico del catálogo.
- **Fase 2 — Implementación de Validaciones**: Código que implementa las validaciones y manejo de errores.
- **Fase 3 — Exposición del Catálogo**: Código que expone el catálogo de productos a través de los endpoints definidos.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/infrastructure/persistence/in-memory-product.repository.ts` — La pieza p1 (adaptador de lectura del catálogo con filtrado y paginación, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/services/product-request.validator.ts` — La pieza p2 (validación y normalización de entradas HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/services/product-error.mapper.ts` — La pieza p3 (mapeo centralizado y seguro de errores HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/services/product-catalog.service.ts` — La pieza p4 (casos de uso del catálogo mediante puertos, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/product.router.ts` — La pieza p5 (composición de endpoints Express y manejo centralizado de errores, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición de Endpoints | adaptador de lectura del catálogo con filtrado y paginación | — | El contrato documenta los parámetros, cuerpos de respuesta y errores de ambos endpoints.; El adaptador en memoria supera los casos de listado, filtrado, catálogo sin coincidencias e identificador inexistente sin depender de Express. | — | — |
| f2 — Implementación de Validaciones | validación y normalización de entradas HTTP | — | Toda consulta o identificador inválido produce un error de validación que identifica el campo afectado.; El mapeador asigna respuestas 400, 404 y 500 con una estructura estable y no expone mensajes ni trazas de errores internos. | — | — |
| f2 — Implementación de Validaciones | mapeo centralizado y seguro de errores HTTP | — | Toda consulta o identificador inválido produce un error de validación que identifica el campo afectado.; El mapeador asigna respuestas 400, 404 y 500 con una estructura estable y no expone mensajes ni trazas de errores internos. | — | — |
| f3 — Exposición del Catálogo | casos de uso del catálogo mediante puertos | `src/application/services/product-catalog.service.ts:ProductCatalogService` | Los endpoints GET /products y GET /products/:productId responden 200 con datos del catálogo usando los puertos inyectados.; Los fallos de validación, producto inexistente y errores inesperados pasan por el manejador central y producen respuestas 400, 404 o 500 sin invocar indebidamente el catálogo. | — | — |
| f3 — Exposición del Catálogo | composición de endpoints Express y manejo centralizado de errores | — | Los endpoints GET /products y GET /products/:productId responden 200 con datos del catálogo usando los puertos inyectados.; Los fallos de validación, producto inexistente y errores inesperados pasan por el manejador central y producen respuestas 400, 404 o 500 sin invocar indebidamente el catálogo. | — | — |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Boilerplate del stack (1)

Sin esto el proyecto no compila ni arranca. **Es tu trabajo crearlo**, y no toca nada de lo pedagogico: es andamiaje del stack.

- [ ] **src/app.spec.ts** — Jest vive dentro de este componente: sin al menos un test real que la use, la tecnologia queda declarada pero sin practicarse y el proyecto no tiene nada que correr.

### 2. Archivos que la arquitectura declara (3 de 21)

La propuesta arquitectonica del reto los lista y no llegaron al repo. Crealos con implementacion real, respetando la capa en la que viven:

- [ ] `src/acceptance/f1.test.ts`
- [ ] `src/acceptance/f2.test.ts`
- [ ] `src/acceptance/f3.test.ts`

### Presentes (20)

- `package.json`
- `tsconfig.json`
- `src/domain/models/product.model.ts`
- `src/domain/models/product-id.model.ts`
- `src/domain/models/http-error-response.model.ts`
- `src/domain/errors/catalog.errors.ts`
- `src/domain/ports/product-repository.port.ts`
- `src/application/ports/product-catalog.port.ts`
- `src/application/services/product-catalog.service.ts`
- `src/infrastructure/http/product.router.ts`
- `src/application/ports/product-request-validation.port.ts`
- `src/application/ports/http-error-mapping.port.ts`
- `src/infrastructure/http/http-error-mapping.adapter.ts`
- `src/infrastructure/http/error-handler.middleware.ts`
- `src/infrastructure/persistence/in-memory-product.repository.ts`
- `src/application/services/product-request.validator.ts`
- `src/application/services/product-error.mapper.ts`
- `src/app.ts`
- `src/server.ts`
- `src/main.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/application` (presente)
- `src/application/ports` (presente)
- `src/application/services` (presente)
- `src/domain` (presente)
- `src/domain/errors` (presente)
- `src/domain/models` (presente)
- `src/domain/ports` (presente)
- `src/infrastructure` (presente)
- `src/infrastructure/http` (presente)
- `src/infrastructure/persistence` (presente)
- `src/docs` (ausente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **hexagonal/clean con puertos de entrada y salida, adaptadores HTTP y persistencia en memoria, casos de uso independientes de Express e inyección manual de dependencias en la raíz de composición**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: Construir endpoints REST con validacion y manejo de errores
- Mision: Exponer el catalogo de productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
