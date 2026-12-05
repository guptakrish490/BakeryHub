import type { FastifyReply, FastifyRequest } from "fastify";
import type { Product } from "./product.types.js";
import { createProductService, deleteProductService, getProductByIdService, getProductsService, incrementQtyService } from "./product.service.js";

const responseHandler = (
    status: number = 500,
    data: any = null,
    success: boolean = !!data,
    error: any = null
) => {
    return {
        success,
        status,
        data,
        error,
    };
};

export const createProduct = async (req: FastifyRequest<{ Body: Product }>, res: FastifyReply) => {
    const product = req.body;
    const result = await createProductService(product);

    if (!result) return res.status(500).send(responseHandler(500, null, false, "Failed to store product!"));

    return res.status(201).send(responseHandler(201, result));
}

export const getProducts = async (req: FastifyRequest, res: FastifyReply) => {
    const result = await getProductsService();
    return res.status(200).send(responseHandler(200, result));
}

export const getProductById = async (req: FastifyRequest<{ Params: { id: String } }>, res: FastifyReply) => {
    const id = req.params.id;
    const result = await getProductByIdService(id);

    if (!result) res.status(404).send(responseHandler(404, null, false, "Product doesn't exist!"));

    return res.status(200).send(responseHandler(200, result));
}

export const incrementProduct = async (req: FastifyRequest<{ Params: { id: String }, Body: { amount: Number } }>, res: FastifyReply) => {
    const id = req.params.id;
    const amount = req.body.amount;

    const result = await incrementQtyService(id, amount);
    if (!result) return res.status(404).send(responseHandler(404, null, false, "Cannot find product!"));

    return res.status(200).send(responseHandler(200, result));
}

export const deleteProduct = async (req: FastifyRequest<{ Params: { id: String } }>, res: FastifyReply) => {
    const id = req.params.id;
    const result = await deleteProductService(id);

    if (!result) res.status(404).send(responseHandler(404, null, false, "Cannot find product"));

    return res.status(200).send(responseHandler(200, result));
}