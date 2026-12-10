# Exposición de Catálogo de Productos

El sistema debe exponer un catálogo de productos a través de endpoints REST. Los productos tienen atributos como nombre, precio, stock y categoría. El sistema debe validar que los nombres de productos no sean duplicados y que los precios no sean negativos. Además, debe manejar errores de manera centralizada.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construccion de APIs REST con Express |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Stack

- **Lenguaje:** TypeScript
- **Framework:** Express 4
- **Version:** Node.js 22

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `npm install --no-audit --no-fund && npm run build`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Definición de Endpoints

**Objetivo:** Definir los endpoints necesarios para exponer el catálogo de productos.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Documentar método, ruta, parámetros, respuestas 200 y errores 400, 404 y 500; la documentación no sustituye la práctica de código.
- Implementar InMemoryProductRepository como adaptador de salida aislado y usar sus casos de aceptación para verificar listados, filtros, ausencia de coincidencias e identificadores inexistentes.
- Dejar la validación de solicitudes y el mapeo de errores para f2, y la composición de rutas Express para f3.

**Entregable:** Contrato documentado de GET /products y GET /products/:productId, acompañado del adaptador de lectura en memoria que fija el comportamiento básico del catálogo.

<details>
<summary>Pistas de conocimiento</summary>

- Considera los atributos de los productos y las operaciones que se pueden realizar sobre ellos.

</details>

### Fase 2: Implementación de Validaciones

**Objetivo:** Implementar las validaciones necesarias para los endpoints definidos.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementar las validaciones para asegurar que los nombres de productos no sean duplicados y que los precios no sean negativos.
- Manejar los errores de validación de manera centralizada.

**Entregable:** Código que implementa las validaciones y manejo de errores.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza middlewares para centralizar el manejo de errores.

</details>

### Fase 3: Exposición del Catálogo

**Objetivo:** Exponer el catálogo de productos a través de los endpoints definidos.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementar la lógica para exponer el catálogo de productos a través de los endpoints definidos.
- Asegurar que los endpoints respondan correctamente a las solicitudes.

**Entregable:** Código que expone el catálogo de productos a través de los endpoints definidos.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza los endpoints definidos en la fase 1 y las validaciones implementadas en la fase 2.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son los endpoints REST y cuál es su propósito en este sistema?
- **paraQueSirve**: ¿Para qué sirven las validaciones en los endpoints REST?
- **comoSeUsa**: ¿Cómo se implementan las validaciones en los endpoints REST?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir al implementar endpoints REST y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones arquitectónicas implica la exposición de un catálogo de productos a través de endpoints REST?

## Criterios de Evaluacion

- Definición correcta de endpoints REST para exponer el catálogo de productos.
- Implementación de validaciones para asegurar que los nombres de productos no sean duplicados y que los precios no sean negativos.
- Manejo centralizado de errores en los endpoints REST.
- Exposición correcta del catálogo de productos a través de los endpoints definidos.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición de Endpoints | adaptador de lectura del catálogo con filtrado y paginación | — | El contrato documenta los parámetros, cuerpos de respuesta y errores de ambos endpoints.; El adaptador en memoria supera los casos de listado, filtrado, catálogo sin coincidencias e identificador inexistente sin depender de Express. | — | — |
| f2 — Implementación de Validaciones | validación y normalización de entradas HTTP | — | Toda consulta o identificador inválido produce un error de validación que identifica el campo afectado.; El mapeador asigna respuestas 400, 404 y 500 con una estructura estable y no expone mensajes ni trazas de errores internos. | — | — |
| f2 — Implementación de Validaciones | mapeo centralizado y seguro de errores HTTP | — | Toda consulta o identificador inválido produce un error de validación que identifica el campo afectado.; El mapeador asigna respuestas 400, 404 y 500 con una estructura estable y no expone mensajes ni trazas de errores internos. | — | — |
| f3 — Exposición del Catálogo | casos de uso del catálogo mediante puertos | `src/application/services/product-catalog.service.ts:ProductCatalogService` | Los endpoints GET /products y GET /products/:productId responden 200 con datos del catálogo usando los puertos inyectados.; Los fallos de validación, producto inexistente y errores inesperados pasan por el manejador central y producen respuestas 400, 404 o 500 sin invocar indebidamente el catálogo. | — | — |
| f3 — Exposición del Catálogo | composición de endpoints Express y manejo centralizado de errores | — | Los endpoints GET /products y GET /products/:productId responden 200 con datos del catálogo usando los puertos inyectados.; Los fallos de validación, producto inexistente y errores inesperados pasan por el manejador central y producen respuestas 400, 404 o 500 sin invocar indebidamente el catálogo. | — | — |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
