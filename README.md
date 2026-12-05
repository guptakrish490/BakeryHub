# BakeryHub

A Redis-powered bakery product API built with TypeScript and Fastify for learning Redis caching patterns.

The API uses PostgreSQL for persistent product storage and Redis for caching product results, negative lookup results, TTL expiration, and cache invalidation.

## Features

- Create, retrieve, update, and delete bakery products
- Redis caching for individual products and product lists
- Negative caching with `__NOT_FOUND__`
- Cache TTL jitter between 300 and 360 seconds
- Cache invalidation after quantity updates and deletions
- PostgreSQL migration for the product table
- Graceful shutdown for Fastify, Redis, and PostgreSQL

## Stack

- **Language:** TypeScript
- **Runtime:** Node.js
- **API framework:** Fastify 5
- **Persistent database:** PostgreSQL with `pg`
- **Cache:** Redis with `redis`
- **Environment configuration:** dotenv
- **Development/build:** `tsx` and the TypeScript compiler

## API

The API is mounted under `/api/products`.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/products` | Create a product |
| `GET` | `/api/products` | Get all products |
| `GET` | `/api/products/:id` | Get a product by UUID |
| `PATCH` | `/api/products/:id` | Increase the product quantity |
| `DELETE` | `/api/products/:id` | Delete a product |

### Create a product

```bash
curl -X POST http://127.0.0.1:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Chocolate Cake",
    "price": 24.99,
    "quantity": 10,
    "category": "Cake"
  }'
```

Supported categories are `Cake`, `Bread`, `Pastry`, and `Others`.

### Increase a product quantity

```bash
curl -X PATCH http://127.0.0.1:3000/api/products/PRODUCT_ID \
  -H "Content-Type: application/json" \
  -d '{ "amount": 5 }'
```

## Project structure

```text
src/
├── app.ts                         Fastify application and route registration
├── server.ts                      Startup and graceful shutdown
├── config/
│   ├── db.ts                      PostgreSQL connection pool
│   ├── env.ts                     Environment variable loading
│   └── redis.ts                   Redis client and reconnection policy
├── db/migrations/
│   └── 01_createProductTable.sql  Product table migration
└── products/
    ├── product.route.ts           HTTP route definitions
    ├── product.controller.ts      Request handling and responses
    ├── product.service.ts         Redis caching and cache invalidation
    ├── product.repository.ts      PostgreSQL queries
    └── product.types.ts           Product TypeScript type
```

Requests enter through `app.ts` and the product routes. Controllers pass work to the product service, which reads or writes Redis before delegating persistent operations to the PostgreSQL repository.

## Getting started

### Prerequisites

- Node.js
- PostgreSQL
- Redis

### Install

```bash
git clone https://github.com/guptakrish490/BakeryHub.git
cd BakeryHub
npm install
```

### Configure

Create a `.env` file in the repository root:

```dotenv
DATABASE_URL=postgresql://username:password@localhost:5432/bakeryhub
REDIS_URL=redis://localhost:6379
PORT=3000
```

PostgreSQL and Redis must be running before the application starts.

### Initialize PostgreSQL

Create the database and run the migration:

```bash
psql "$DATABASE_URL" -f src/db/migrations/01_createProductTable.sql
```

### Run

Development mode:

```bash
npm run dev
```

Production build:

```bash
npm run build
npm start
```

The API listens on `127.0.0.1:3000` by default.

## Redis cache behavior

- `GET /api/products` uses the `product:all` cache key
- `GET /api/products/:id` uses `product:<id>`
- Missing database results are cached as `__NOT_FOUND__`
- Valid results receive randomized TTLs to reduce simultaneous expirations
- Quantity updates and deletions invalidate individual product entries
- Redis and PostgreSQL connections are closed during shutdown

## License

MIT
