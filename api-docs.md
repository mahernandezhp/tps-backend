# TPS Laravel - API Endpoints Documentation

Este documento lista todos los endpoints disponibles en el backend tras la habilitación de todas las tablas como APIs, separados en los grupos requeridos por los proyectos `tps-admin` y `tps-frontend`.

La URL base para todos los endpoints asume que el backend corre en el dominio principal (por ejemplo `http://localhost:8000`), y todas las rutas tienen el prefijo `/api`.

---

## 1. Backoffice APIs (`tps-admin`)
**Prefijo Base:** `/apis/backoffice/`
**Protección:** Todas estas rutas requieren el token de autenticación del administrador (`Authorization: Bearer <token>`).

Se expone un CRUD completo (Resource API) para cada tabla del sistema.
Para cada recurso (`{resource}`), existen los siguientes 5 métodos:
- `GET /apis/backoffice/{resource}`: Listar todos los registros (Index)
- `POST /apis/backoffice/{resource}`: Crear un nuevo registro (Store)
- `GET /apis/backoffice/{resource}/{id}`: Ver el detalle de un registro (Show)
- `PUT/PATCH /apis/backoffice/{resource}/{id}`: Actualizar un registro (Update)
- `DELETE /apis/backoffice/{resource}/{id}`: Eliminar un registro (Destroy)

**Recursos disponibles:**
- `addresses` (Direcciones)
- `attributes` (Atributos de producto)
- `attribute-values` (Valores de atributos)
- `carts` (Carritos)
- `cart-items` (Items de carrito)
- `categories` (Categorías)
- `orders` (Órdenes / Pedidos)
- `order-items` (Items de órdenes)
- `products` (Productos)
- `product-images` (Imágenes de productos)
- `product-variants` (Variantes de productos)
- `testimonials` (Testimonios)
- `users` (Usuarios)

*Ejemplo:* `GET /apis/backoffice/products` obtiene todos los productos.

---

## 2. Storefront APIs (`tps-frontend`)
**Prefijo Base:** `/apis/store/`
**Propósito:** Endpoints para la navegación, carrito y checkout públicos.

### Autenticación
- `POST /apis/store/register`: Registrar nuevo usuario cliente.
- `POST /apis/store/login`: Iniciar sesión (Retorna el token Bearer).
- `POST /apis/store/logout`: Cerrar sesión *(Requiere Auth)*.
- `GET /apis/store/me`: Obtener los datos del usuario actualmente autenticado *(Requiere Auth)*.

### Catálogo y Productos (Público, Read-Only)
- `GET /apis/store/categories`: Listar todas las categorías.
- `GET /apis/store/products`: Listar productos (soporta filtros y paginación).
- `GET /apis/store/products/featured`: Obtener lista de productos destacados.
- `GET /apis/store/products/{slug}`: Obtener el detalle completo de un producto por su slug.

### Carrito y Checkout
- `GET /apis/store/cart`: Obtener el carrito actual.
- `POST /apis/store/cart`: Añadir un item al carrito.
- `PUT /apis/store/cart/{itemId}`: Modificar la cantidad de un item.
- `DELETE /apis/store/cart/{itemId}`: Eliminar un item del carrito.
- `POST /apis/store/cart/merge`: Fusionar el carrito de invitado con el del usuario al hacer login *(Requiere Auth)*.
- `POST /apis/store/checkout`: Enviar la orden para finalizar la compra.

### Pagos
- `POST /apis/store/payment/mercadopago/{orderId}`: Generar la preferencia de pago para MercadoPago asociada a una orden.

---

## 3. My Account APIs (`tps-frontend` / Perfil de Cliente)
**Prefijo Base:** `/apis/store/myaccount/`
**Protección:** Todas estas rutas requieren el token de autenticación del cliente logueado.

### Perfil
- `GET /apis/store/myaccount/profile`: Obtener los datos del perfil.
- `PUT /apis/store/myaccount/profile`: Actualizar los datos del perfil (nombre, email, contraseña, etc).

### Mis Direcciones
- `GET /apis/store/myaccount/addresses`: Listar las direcciones guardadas por el usuario.
- `POST /apis/store/myaccount/addresses`: Agregar una nueva dirección.
- `PUT /apis/store/myaccount/addresses/{id}`: Editar una dirección existente.
- `DELETE /apis/store/myaccount/addresses/{id}`: Eliminar una dirección.

### Mis Órdenes
- `GET /apis/store/myaccount/orders`: Historial de pedidos realizados por el usuario.
- `GET /apis/store/myaccount/orders/{reference}`: Detalle de un pedido específico por su código de referencia.

---

## 4. Prestashop Legacy APIs
**Prefijo Base:** `/apis/prestashop/`
**Propósito:** Acceso de sólo lectura en tiempo real a la base de datos de Prestashop (`todoparasoldarcommx`). Este es un endpoint dinámico que te permite consultar dinámicamente **cualquiera** de las más de 160 tablas originales de Prestashop (ej. `ps_product`, `ps_category`, `ps_customer`).

Para este endpoint, el sistema añade automáticamente el prefijo `ps_` a la tabla solicitada, por lo que debes enviar el nombre base de la tabla.

### Consultas Dinámicas
- `GET /apis/prestashop/{table}`: Listar registros de la tabla. Soporta **paginación**, **ordenamiento** y **filtros avanzados**.
  - **Paginación:** Usa el parámetro `?limit=20` y `?page=2`.
  - **Ordenamiento:** Usa `?sort_by=column` y `?sort_dir=asc|desc`.
  - **Filtros exactos:** `?id_category_default=5`
  - **Filtros avanzados:** Se soportan operadores pasándolos como array `[operador]`. Operadores soportados: `eq`, `neq`, `gt`, `gte`, `lt`, `lte`, `like`.
    - *Ejemplo mayor que:* `/apis/prestashop/product?price[gt]=100`
    - *Ejemplo LIKE:* `/apis/prestashop/product?reference[like]=S-100`

- `GET /apis/prestashop/{table}/{id}`: Ver el detalle de un registro usando la llave primaria de la tabla (el sistema deduce inteligentemente `id_{table}`).
  - *Ejemplo:* `/apis/prestashop/product/12` devolverá el producto cuyo `id_product` sea 12.

**Tablas más comunes disponibles (entre muchas otras):**
- `product`
- `category`
- `customer`
- `orders`
- `address`
- `manufacturer`
- `supplier`
