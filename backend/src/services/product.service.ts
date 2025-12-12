import prisma from "../prisma/client";


interface ProductInput {
  name: string;
  description?: string;
  price: number;
}

export async function createProductService(data: ProductInput) {
  if (!data.name || data.price == null) {
    throw new Error("name and price are required");
  }

  return prisma.product.create({
    data: {
      name: data.name,
      description: data.description,
      price: Number(data.price),
    },
  });
}

export async function listProductsService(query: any) {
  const { name, minPrice, maxPrice } = query;

  const where: any = {};

  if (name) {
    where.name = { contains: name, mode: "insensitive" };
  }

  if (minPrice || maxPrice) where.price = {};
  if (minPrice) where.price.gte = Number(minPrice);
  if (maxPrice) where.price.lte = Number(maxPrice);

  return prisma.product.findMany({
    where,
    orderBy: { id: "asc" },
  });
}

export async function getProductService(id: number) {
  return prisma.product.findUnique({
    where: { id },
  });
}

export async function updateProductService(id: number, data: Partial<ProductInput>) {
  try {
    return await prisma.product.update({
      where: { id },
      data,
    });
  } catch {
    throw new Error("Product not found");
  }
}

export async function deleteProductService(id: number) {
  try {
    await prisma.product.delete({ where: { id } });
  } catch {
    throw new Error("Product not found");
  }
}
