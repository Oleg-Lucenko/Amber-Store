import { centsToDollars } from "@shared/lib/money";
import { ProductUI, ProductWithCategory } from "../model/types";

export function mapProductToUI(product: ProductWithCategory): ProductUI {
  const productUI = {
    ...product,
    priceDollars: centsToDollars(product.price),
    categorySlug: product.category.slug,
  };

  return productUI;
}