Backend - API CRUD de Empleados (Node.js, Express, MySQL)
=========================================================

API REST desarrollada con **Node.js**, **Express** y **MySQL** para gestionar un CRUD de empleados.  
Se expone en el puerto **3001** y es consumida por el frontend en [Employees-frontend](https://github.com/KevinnC18/Employees-frontend).

### Requisitos previos

- **Node.js** y **npm** instalados.
- **MySQL** instalado y en ejecución.

### Configuración de la base de datos

1. Crea una base de datos en MySQL.
2. Crea la tabla `empleados` con al menos estas columnas:

```sql
CREATE TABLE empleados (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  edad INT NOT NULL,
  pais VARCHAR(100) NOT NULL,
  cargo VARCHAR(100) NOT NULL,
  anios INT NOT NULL
);
```

3. Crea un archivo `.env` dentro de la carpeta `server` con las credenciales de tu base de datos:

```env
DB_HOST=localhost
DB_USER=tu_usuario
DB_PASSWORD=tu_password
DB_NAME=tu_base_de_datos
```

El archivo `db.js` usa estas variables para crear la conexión con MySQL.

### Instalación

Desde la raíz del proyecto:

```bash
npm install
```

### Estructura del proyecto (backend)

La carpeta `server` contiene principalmente:

- **`index.js`**: Punto de entrada del servidor.  
  - Crea la aplicación de Express.  
  - Habilita `cors` y el middleware `express.json()` para trabajar con JSON.  
  - Define las rutas `/empleados` para listar, crear, actualizar y eliminar empleados.  
  - Inicia el servidor en el puerto `3001`.

- **`db.js`**: Archivo de configuración de la base de datos.  
  - Importa `mysql2` y carga las variables del archivo `.env` con `dotenv`.  
  - Crea la conexión a MySQL usando `DB_HOST`, `DB_USER`, `DB_PASSWORD` y `DB_NAME`.  
  - Exporta la conexión para que `index.js` pueda ejecutar consultas.

- **`.env`**:  
  - Contiene las credenciales reales de conexión a la base de datos (host, usuario, contraseña y nombre de la base).

- **`package.json`**:  
  - Define las dependencias (`express`, `cors`, `mysql2`, `dotenv`) y los scripts (`npm start`, `npm run dev`).

### Ejecutar el servidor

Modo desarrollo (con `nodemon`):

```bash
npm run dev
```

Modo normal:

```bash
npm start
```

El servidor se levantará en:

```text
http://localhost:3001
```

### Endpoints principales

Todos los endpoints trabajan sobre el recurso `empleados`:

- **GET `/empleados`**  
  Devuelve el listado completo de empleados.

- **POST `/empleados`**  
  Crea un nuevo empleado.  
  Body (JSON):

  ```json
  {
    "nombre": "Juan Perez",
    "edad": 30,
    "pais": "México",
    "cargo": "Desarrollador",
    "anios": 5
  }
  ```

- **PUT `/empleados/:id`**  
  Actualiza un empleado existente con el `id` indicado.

- **DELETE `/empleados/:id`**  
  Elimina el empleado con el `id` indicado.

### Notas

- El archivo `index.js` configura las rutas y el puerto (`3001`).
- El frontend espera que esta API esté disponible para funcionar correctamente.

