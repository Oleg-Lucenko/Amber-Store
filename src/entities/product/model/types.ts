import type { ReactNode } from "react";
import type { Category, Prisma, Product } from "@generated/prisma/client";

export type { Category, Product };

const productWithCategoryArgs = {
  include: {
    category: true,
  },
} satisfies Prisma.ProductDefaultArgs;

export type ProductWithCategory = Prisma.ProductGetPayload<
  typeof productWithCategoryArgs
>;

export type ProductUI = Omit<Product, "price"> & {
  priceDollars: number;
  categorySlug: ProductWithCategory["category"]["slug"];
};

export interface ProductsUIData {
  products: ProductUI[];
  totalPages: number;
  isCatalogEmpty: boolean;
}

export type CategoryWithProducts = {
  category: Category;
  products: ProductUI[];
  isCatalogEmpty: boolean;
};

export type PriceSort = "asc" | "desc";

export type CatalogQuery = {
  page: number;
  sort?: PriceSort;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
};

export type ProductCardProps = Pick<
  ProductUI,
  "name" | "imgPath" | "priceDollars" | "description"
> & {
  actions?: ReactNode;
};

export type ProductListProps = {
  products: ProductUI[];
  totalPages?: number;
  catalogQuery: CatalogQuery;
};

export type ProductListItemProps = Pick<
  ProductUI,
  "name" | "imgPath" | "slug" | "priceDollars" | "categorySlug"
> & {
  actions?: ReactNode;
};
