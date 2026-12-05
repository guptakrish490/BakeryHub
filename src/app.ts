import Fastify from 'fastify';
import productRoutes from './products/product.route.js';

const app = Fastify({ logger: true });

app.register(productRoutes, { prefix: "/api/products" })

export default app;