# Taller Práctico: Agenda de Citas y Testing

**Nombres y apellidos:**_________

**Id:**_________


## Objetivo del Ejercicio
Desarrollar una aplicación web para gestionar citas (CRUD) y validar su funcionamiento mediante pruebas automatizadas.

```text

Debe entregar esté documento con las respuestas y el código fuente.

```

## Especificaciones Técnicas
1. **Modelo de Datos (`Cita`):** Debe contener al menos `id`, `titulo`, `fecha`, `hora` y `descripcion`.
2. **Vistas (EJS):** Un listado de citas, un formulario para crear/editar, y la confirmación de eliminación.
3. **Base de Datos:** Utilizar base de datos relacional.

## Requisitos de Pruebas --10 Tests Obligatorios--

Deberán implementar exactamente los siguientes 10 tests y adjuntar las evidencias pertinentes (code, fotos, screens, etc). 

**Pruebas Unitarias (Jest):**
1. **Creación exitosa:** Validar que la función de crear cita retorne el objeto cita creado cuando se le pasan datos válidos.

```text

Aquí su respuesta

```

2. **Regla de negocio (Sad Path):** Validar que la función de crear cita arroje un error si se intenta registrar una cita en una fecha/hora del pasado.

```text

Aquí su respuesta

```

3. **Lectura por ID:** Validar que la función de obtener cita retorne la información correcta al pasarle un `id` existente.

```text

Aquí su respuesta

```

4. **Manejo de errores (Sad Path):** Validar que la función de obtener cita retorne *404 Not Found* si el `id` no existe en la base de datos.

```text

Aquí su respuesta

```

5. **Actualización:** Validar que al actualizar una cita, los campos modificados (ej. cambiar la hora) se reflejen correctamente en el objeto devuelto.

```text

Aquí su respuesta

```

6. **Eliminación:** Validar que la función de borrar cita retorne un booleano `true` o un mensaje de éxito tras eliminar un registro.

```text

Aquí su respuesta

```

**Pruebas E2E / Integración (Supertest):**
7. **Leer el listado (GET `/citas`):** Comprobar que responda con un código HTTP `200 OK` y que el HTML renderizado por EJS contenga el título de la página (ej. "Mi Agenda").

```text

Aquí su respuesta

```

8. **Crear desde formulario (POST `/citas`):** Enviar un payload válido simulando el envío del formulario. Comprobar que responda con un código HTTP `302 Found` (redirección a `/citas` tras guardar exitosamente).

```text

Aquí su respuesta

```

9. **Fallo de validación en ruta (POST `/citas`):** Enviar un payload al que le falte el campo obligatorio `titulo`. Verificar que la ruta responda con un código HTTP `400 Bad Request` o `422 Unprocessable Entity` y el mensaje de error correspondiente.

```text

Aquí su respuesta

```

10. **Eliminar vía HTTP (DELETE `/citas/:id`):** Simular una petición para borrar una cita y comprobar que devuelva el código de estado correcto (ej. `200 OK` o redirección `302`) y verificar que un subsecuente `GET` a ese `id` devuelva un error `404`.

```text

Aquí su respuesta

```

## Preguntas

Para asegurar que están comprendiendo el *por qué* detrás del código, respondan a estas preguntas de su proyecto en la caja de texto:
1. En el patrón MVT, ¿por qué es vital separar la lógica de base de datos (Modelo) de las funciones manejadoras de rutas (Controladores de Express) antes de empezar a escribir pruebas unitarias?

```text

Aquí su respuesta

```


2. Si tuvieras validaciones de seguridad complejas como middlewares en Express, ¿cómo afectaría esto a tus pruebas E2E con Supertest y qué estrategias usarías para probar solo los controladores?

```text

Aquí su respuesta

```

3. En las pruebas unitarias (tests 1 al 6), ¿por qué utilizamos funciones como `jest.fn()` o `jest.mock()` para simular la base de datos en lugar de guardar datos reales en ella?

```text

Aquí su respuesta

```

4. ¿Cuál es la diferencia fundamental entre cómo evalúa la aplicación una prueba unitaria frente a cómo lo hace Supertest en una prueba E2E?

```text

Aquí su respuesta

```

5. Al ejecutar el informe de cobertura de código, notarás que no es necesario llegar al 100%. ¿En qué partes de tu código es más crítico tener una alta cobertura y por qué?

```text

Aquí su respuesta

```

---

# Guía de pruebas con Jest y Supertest

- **Jest** para pruebas unitarias y aserciones.
- **Supertest** para pruebas de integración HTTP.

## 1. Configuración del Proyecto e Instalación de Dependencias

Primero, inicializa tu proyecto e instala Express. A continuación, debes instalar TypeScript y sus tipos de Node correspondientes como dependencias de desarrollo.

```bash
npm init -y
npm install express
npm install -D typescript ts-node @types/node
```

Luego, instala las herramientas de prueba. Necesitarás **Jest** y **ts-jest** (el preprocesador que permite a Jest entender TypeScript), además de **Supertest** para las pruebas End-to-End.

```bash
npm install -D jest ts-jest @types/jest
npm install -D supertest @types/supertest
```

## 2. Configurar TypeScript

Genera y configura tu archivo `tsconfig.json` para indicarle al compilador dónde buscar y guardar tu código:

```json
{
  "compilerOptions": {
    "outDir": "dist",
    "rootDir": "src"
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
```

## 3. Configurar Jest

Puedes inicializar la configuración de Jest automáticamente ejecutando `npx ts-jest config:init`. Esto creará un archivo base. 

Alternativamente, si utilizas un archivo `jest.config.mjs` o `jest.config.js`, asegúrate de usar el **preset de `ts-jest`** y definir el entorno de prueba como **node**:

```javascript
export default {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/src"]
};
```

**Generación del Informe de Cobertura (Coverage):**
Para poder identificar qué partes del código carecen de pruebas, añade el siguiente script en tu `package.json`:
```json
"scripts": {
  "test": "jest",
  "test:coverage": "jest --coverage"
}
```
Si deseas que Jest evalúe todos tus archivos fuente y no solo aquellos que ya tienen pruebas escritas, puedes añadir a tu configuración de Jest la directiva `"collectCoverageFrom": ["src/**/*.{ts,tsx,js,jsx}", "!src/**/*.d.ts"]`.

## 4. Escribir Pruebas Unitarias con Jest

Las pruebas unitarias deben evaluar piezas aisladas de código, como funciones puras o clases individuales. Se estructuran utilizando las palabras clave `describe` (para agrupar), `test` o `it` (para el caso de prueba) y `expect` (para las aserciones).

**Ejemplo de una función a probar (`src/utils.ts`):**
```typescript
export function add(a: number, b: number) {
  return a + b;
}
```

**Ejemplo de prueba unitaria (`src/tests/utils.test.ts`):**
```typescript
import { add } from "../utils";

describe("Pruebas de utilidades", () => {
  test("debería sumar dos números correctamente", () => {
    expect(add(2, 3)).toBe(5);
  });
});
```

Si requieres probar un componente que tiene dependencias externas (como un controlador de Express que depende de un servicio), puedes **simular (mockear)** esas dependencias utilizando `jest.mock()` y definiendo implementaciones falsas con `jest.fn()` para aislar la prueba.

## 5. Escribir Pruebas End-to-End (E2E) con Supertest

Las pruebas de integración con **Supertest** te permiten levantar de forma programática tu servidor Express y simular peticiones HTTP reales (GET, POST, PUT, DELETE) contra tus rutas para verificar los códigos de estado y el contenido de las respuestas.

**Ejemplo de tu aplicación Express (`src/server.ts`):**
```typescript
import express from "express";

export function createServer() {
  const app = express();
  app.use(express.json());
  
  app.get("/health", (req, res) => {
    res.json({ ok: true });
  });

  return app;
}
```

**Ejemplo de Prueba de Integración (`src/tests/integration.test.ts`):**
```typescript
import request from "supertest";
import { createServer } from "../server";

describe("Pruebas E2E de la API", () => {
  test("el endpoint de /health debería retornar 200 OK", async () => {
    const app = createServer();
    
    const res = await request(app).get("/health");
    
    // Verificamos el código de estado HTTP
    expect(res.status).toBe(200);
    // Verificamos el payload de la respuesta
    expect(res.body.ok).toBe(true);
  });
});
```
**Tip sobre Middlewares:** Si tus rutas están protegidas por middlewares de autenticación complejos, en tus pruebas de integración puedes simular y desactivar dicho middleware utilizando la técnica `jest.mock` para asegurar que pruebas exclusivamente el flujo de la ruta. 

**Ejecución:**
Finalmente, corre el comando `npm test` para ver el resultado de tus pruebas, o `npm run test:coverage` para examinar el informe de cobertura de tu proyecto. Apunta a tener una cobertura fuerte en el código que implementa lógica empresarial en lugar de buscar un 100% de cobertura a ciegas.
