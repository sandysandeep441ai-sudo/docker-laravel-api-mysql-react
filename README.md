# Laravel + React (Docker) – Runbook

This repo contains:

- `backend/` – Laravel API (PHP 8.3) + MySQL
- `frontend/` – React (Vite) admin UI

## Requirements

- Docker Desktop (Windows)
- Ports available on your machine:
  - `8000` (Laravel)
  - `5173` (React)
  - `3306` (MySQL)

## Quick Start (first time)

From the repo root (`C:\code\POC\Laravel-React`):

1. Start containers

```powershell
docker compose up -d
```

2. Install backend dependencies (if not already)

```powershell
docker compose exec backend composer install
```

3. Generate Laravel app key

```powershell
docker compose exec backend php artisan key:generate
```

4. Run migrations

```powershell
docker compose exec backend php artisan migrate
```

5. Frontend install (if not already)

```powershell
docker compose exec frontend sh -lc "npm install"
```

6. Run React dev server

```powershell
docker compose exec frontend sh -lc "npm run dev -- --host 0.0.0.0 --port 5173"
```

## URLs

- React UI: http://localhost:5173
- Laravel App: http://localhost:8000
- Products API:
  - `GET http://localhost:8000/api/products`
  - `POST http://localhost:8000/api/products`

## Database (MySQL)

Configured in `docker-compose.yml`:

- Database: `ecommerce`
- User: `ecommerce`
- Password: `ecommerce`
- Port: `3306`

Laravel `.env` must match:

```env
DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=ecommerce
DB_USERNAME=ecommerce
DB_PASSWORD=ecommerce
```

## Useful Commands

### Docker

- Check status

```powershell
docker compose ps
```

- View logs

```powershell
docker compose logs -f backend
```

```powershell
docker compose logs -f mysql
```

```powershell
docker compose logs -f frontend
```

- Restart a service

```powershell
docker compose restart backend
```

### Laravel

- List routes

```powershell
docker compose exec backend php artisan route:list
```

- Run migrations

```powershell
docker compose exec backend php artisan migrate
```

- Create a product quickly (test)

```powershell
curl -X POST http://localhost:8000/api/products `
  -H "Content-Type: application/json" `
  -d "{\"name\":\"Test Product\",\"description\":\"First product\",\"price\":99.99}"
```

### React (Vite)

- Start dev server (inside container)

```powershell
docker compose exec frontend sh -lc "npm run dev -- --host 0.0.0.0 --port 5173"
```

## Frontend config

`frontend/.env`:

```env
VITE_API_URL=http://localhost:8000
```

Note: Vite typically reloads itself when `.env` changes, but if you see old values, stop and restart the Vite dev server.

## Windows + Docker Troubleshooting

### 1) React changes not hot-reloading

On Windows bind mounts, filesystem events can be unreliable. We enabled polling:

`frontend/vite.config.js` includes:

- `server.watch.usePolling = true`

If changes still don’t show, restart the dev server.

### 2) `node_modules` becomes corrupted / missing packages

Fix by reinstalling:

```powershell
docker compose exec frontend sh -lc "rm -rf node_modules package-lock.json && npm install"
```

### 3) Backend artisan errors like missing `vendor/autoload.php`

Install composer dependencies:

```powershell
docker compose exec backend composer install
```

## Code Structure (Frontend)

- `frontend/src/api/products.js` – API client functions
- `frontend/src/hooks/useProducts.js` – page logic/state (CRUD)
- `frontend/src/components/ProductForm.jsx` – UI-only form
- `frontend/src/components/ProductTable.jsx` – UI-only table

## Code Structure (Backend)

- `backend/app/Http/Controllers/ProductController.php` – thin controller
- `backend/app/Services/ProductService.php` – business layer
- `backend/app/Repositories/ProductRepository.php` – DB layer
- `backend/routes/api.php` – API routes (`Route::apiResource('products', ...)`)
