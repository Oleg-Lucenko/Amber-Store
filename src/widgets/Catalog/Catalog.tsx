import { CatalogQuery, ProductUI } from "@entities/product/model/types";
import { ProductsControlls } from "@widgets/products-list/product-controls/ProductsControlls";
import { ProductsList } from "@widgets/products-list/ProductsList";
import styles from "./catalog.module.scss";

type CatalogProps = {
  title: string;
  catalogQuery: CatalogQuery;
  products?: ProductUI[];
  totalPages?: number;
  priceError?: string;
};

export function Catalog({
  title,
  catalogQuery,
  products,
  totalPages,
  priceError,
}: CatalogProps) {
  return (
    <div>
      {title && <h1 className={styles.title}>{title}</h1>}

      <ProductsControlls {...catalogQuery} priceError={priceError} />
      {priceError === undefined && products && (
        <ProductsList
          products={products}
          totalPages={totalPages}
          catalogQuery={catalogQuery}
        />
      )}
    </div>
  );
}
