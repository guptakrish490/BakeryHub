import type { QueryResult } from "pg";
import { pool } from "../config/db.js";
import type { Product } from "./product.types.js";

export const createProduct: (product: Product) => Promise<Product | null> = async (product) => {
    const query =
        `INSERT INTO product(name, price, quantity, category)
        VALUES ($1, $2, $3, $4)
        RETURNING *;`

    const result: QueryResult<Product> =
        await pool.query(
            query, [product.name, product.price, product.quantity, product.category]
        );

    return result.rows[0] ?? null;
}

export const getProducts: () => Promise<Product[] | null> = async () => {
    const query =
        `SELECT * FROM product;`

    const result: QueryResult<Product> = await pool.query(query);

    return result.rows ?? null;
}

export const getProductByid: (id: String) => Promise<Product | null> = async (id) => {
    const query =
        `SELECT * FROM product
        WHERE product_id=$1;`

    const result: QueryResult<Product> = await pool.query(query, [id]);

    return result.rows[0] ?? null;
}

export const incrementQty: (id: String, amount: Number) => Promise<Product | null> = async (id, amount) => {
    const query =
        `UPDATE product
        SET quantity=quantity+$1
        WHERE product_id=$2
        RETURNING *`;

    const result: QueryResult<Product> = await pool.query(query, [amount, id]);

    return result.rows[0] ?? null;
}

export const deleteProduct: (id: String) => Promise<Product | null> = async (id) => {
    const query =
        `DELETE FROM product
        WHERE product_id=$1
        RETURNING *;`

    const result: QueryResult<Product> = await pool.query(query, [id]);

    return result.rows[0] ?? null;
}