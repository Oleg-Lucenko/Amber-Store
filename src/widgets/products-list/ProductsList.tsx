"use client";

import { NoProducts, ProductListItem } from "@entities/product";
import { AddToCartButton } from "@features/cart";
import { ProductListProps } from "@entities/product/model/types";
import styles from "./products-list.module.scss";
import Pagination from "./pagination/Pagination";

export function ProductsList({
  products,
  totalPages,
  catalogQuery,
}: ProductListProps) {
  if (products.length === 0) {
    return <NoProducts title="No products match your filters." />;
  }

  return (
    <>
      <ul className={styles.productsList}>
        {products.map((product) => (
          <ProductListItem
            key={product.id}
            name={product.name}
            imgPath={product.imgPath}
            slug={product.slug}
            priceDollars={product.priceDollars}
            categorySlug={product.categorySlug}
            actions={
              <AddToCartButton
                product={{
                  id: product.id,
                  name: product.name,
                  imgPath: product.imgPath,
                  priceDollars: product.priceDollars,
                  slug: product.slug,
                  categorySlug: product.categorySlug,
                }}
              />
            }
          />
        ))}
      </ul>

      {totalPages !== undefined && totalPages > 1 && (
        <Pagination totalPages={totalPages} catalogQuery={catalogQuery} />
      )}
    </>
  );
}
