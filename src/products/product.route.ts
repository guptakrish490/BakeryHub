import type { FastifyInstance } from "fastify";
import { createProduct, deleteProduct, getProductById, getProducts, incrementProduct } from "./product.controller.js";

const productRoutes = async (app: FastifyInstance) => {
    app.post("/", createProduct);
    app.get("/", getProducts);
    app.get("/:id", getProductById);
    app.patch("/:id", incrementProduct);
    app.delete("/:id", deleteProduct);
};

export default productRoutes;