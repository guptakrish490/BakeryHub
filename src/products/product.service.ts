import redis from "../config/redis.js";
import { createProduct, deleteProduct, getProductByid, getProducts, incrementQty } from "./product.repository.js";
import type { Product } from "./product.types.js";

export const createProductService: (product: Product) => Promise<Product | null> = async (product: Product) => {
    const result = await createProduct(product);
    return result;
}

export const getProductsService: () => Promise<Product[] | null> = async () => {
    const cacheKey = "product:all";

    const cachedProducts = await redis.get(cacheKey);
    if (cachedProducts) {
        if (cachedProducts === "__NOT_FOUND__") return null;
        return JSON.parse(cachedProducts);
    } else {
        await redis.set(cacheKey, "__NOT_FOUND__");
    }

    const products = await getProducts();
    if (!products) return null;

    const ttl = 300 + Math.ceil(Math.random() * 60);
    await redis.set(cacheKey, JSON.stringify(products), { EX: ttl });

    return products;
}

export const getProductByIdService: (id: String) => Promise<Product> = async (id) => {
    const cacheKey = `product:${id}`;

    // bring from cache
    const cachedProduct = await redis.get(cacheKey);
    if (cachedProduct) {
        if (cachedProduct === "__NOT_FOUND__") return null;
        return JSON.parse(cachedProduct);
    } 
    else {
        await redis.set(cacheKey, "__NOT_FOUND__");
    }

    // get from db
    const product = await getProductByid(id);
    if (!product) return null;

    // store in cache with TTL with TTL jitter
    const ttl = 300 + Math.ceil(Math.random() * 60);

    await redis.set(cacheKey, JSON.stringify(product), { EX: ttl });
    return product;

}

export const incrementQtyService: (id: String, amount: Number) => Promise<Product | null> = async (id, amount) => {
    const cacheKey = `product:${id}`;

    const updatedProduct = await incrementQty(id, amount);
    if (!updatedProduct) return null;

    await redis.del(cacheKey);
    return updatedProduct;
}

export const deleteProductService: (id: String) => Promise<Product | null> = async (id) => {
    const cacheKey = `product:${id}`;

    await redis.del(cacheKey);
    const result = await deleteProduct(id);

    if (!result) return null;

    return result;
}