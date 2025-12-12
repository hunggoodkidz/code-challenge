import { Request, Response } from "express";

import {
  createProductService,
  listProductsService,
  getProductService,
  updateProductService,
  deleteProductService,
} from "../services/product.service";

export async function createProduct(req: Request, res: Response) {
  try {
    const product = await createProductService(req.body);
    res.status(201).json(product);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function listProducts(req: Request, res: Response) {
  const products = await listProductsService(req.query);
  res.json(products);
}

export async function getProduct(req: Request, res: Response) {
  const id = Number(req.params.id);
  const product = await getProductService(id);

  if (!product) return res.status(404).json({ error: "Product not found" });

  res.json(product);
}

export async function updateProduct(req: Request, res: Response) {
  const id = Number(req.params.id);

  try {
    const updated = await updateProductService(id, req.body);
    res.json(updated);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function deleteProduct(req: Request, res: Response) {
  const id = Number(req.params.id);

  try {
    await deleteProductService(id);
    res.status(204).send();
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}
