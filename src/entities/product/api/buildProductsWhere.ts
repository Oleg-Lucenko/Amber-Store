import type { Prisma } from "@generated/prisma/client";
import { CatalogQuery } from "../model/types";
import { dollarsToCents } from "@shared/lib/money";

export function buildProductsWhere(
  query: CatalogQuery,
  categoryId?: number,
): Prisma.ProductWhereInput {
  const where: Prisma.ProductWhereInput = {};
  const price: Prisma.IntFilter = {};

  if (categoryId !== undefined) {
    where.categoryId = categoryId;
  }

  if (query.minPrice !== undefined) {
    price.gte = dollarsToCents(query.minPrice);
    where.price = price;
  }

  if (query.maxPrice !== undefined) {
    price.lte = dollarsToCents(query.maxPrice);
    where.price = price;
  }

  if (query.search !== undefined) {
    where.name = {
      contains: query.search,
      mode: "insensitive",
    };
  }

  return where;
}