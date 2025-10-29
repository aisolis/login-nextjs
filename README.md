# Login MegaEvent (Frontend)

Interfaz en Next.js que consume un microservicio de autenticación con los endpoints:
- GET /health
- POST /login { usr, pdw }

La app realiza el login contra el microservicio, guarda el JWT y redirige a un dashboard según el rol recibido: Administrador, Organizador o Cliente.

## Variables de entorno
Crea un archivo `.env.local` en la raíz del proyecto con:

```
# URL base del microservicio de autenticación (visible en el navegador)
NEXT_PUBLIC_API_BASE=http://localhost:3000
```

También dejamos `.env.example` como referencia.

## Ejecutar en desarrollo
```
npm install
npm run dev
```
Abre http://localhost:3000

## Flujo de autenticación
1. En la página de inicio (app/page.tsx) ingresa correo y contraseña.
2. Se realiza un POST a `${NEXT_PUBLIC_API_BASE}/login` con body JSON:
   `{ "usr": "<email>", "pdw": "<password>" }`.
3. Se espera una respuesta como:
```
{
  "token": "<JWT>",
  "user": {
    "id_usuario": 1,
    "nombre": "Admin",
    "email": "admin@miapp.com",
    "id_rol": 1,
    "rol": { "id_rol": 1, "nombre": "Administrador" }
  }
}
```
4. La app guarda `token` en localStorage (clave `authToken`) y `user` (clave `authUser`).
5. Redirección automática por rol:
   - Administrador → `/admin`
   - Organizador → `/organizador`
   - Cliente/Usuario → `/cliente`

## Pruebas rápidas con curl contra el backend
Health:
```
curl -i http://localhost:3000/health
```
Login (Linux/macOS):
```
curl -X POST "http://localhost:3000/login" \
  -H "Content-Type: application/json" \
  -d '{"usr":"admin@miapp.com","pdw":"miClave123"}'
```
Login (Windows PowerShell):
```
curl -Method POST "http://localhost:3000/login" \
  -H "Content-Type: application/json" \
  -d '{"usr":"admin@miapp.com","pdw":"miClave123"}'
```

## Notas
- Si insertas usuarios por SQL, asegúrate de que la contraseña esté hasheada con bcrypt.
- Si cambias el puerto o el host del backend, ajusta `NEXT_PUBLIC_API_BASE` en `.env.local`.
- Los dashboards son páginas simples en:
  - `app/admin/page.tsx`
  - `app/organizador/page.tsx`
  - `app/cliente/page.tsx`
