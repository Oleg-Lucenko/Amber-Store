"use client";

import { Sort } from "./parts/sort/Sort";
import { PriceSort } from "@entities/product/model/types";
import { PriceRange } from "./parts/price-range/PriceRange";
import { Search } from "./parts/search/search";
import styles from "./product-controls.module.scss";

type ControllsProps = {
  sort?: PriceSort | undefined;
  minPrice?: number;
  maxPrice?: number;
  priceError?: string;
  search?: string;
};

export function ProductsControlls({
  sort,
  minPrice,
  maxPrice,
  priceError,
  search,
}: ControllsProps) {
  return (
    <div className={styles.controls}>
      <PriceRange
        minPrice={minPrice}
        maxPrice={maxPrice}
        priceError={priceError}
      />
      <Search search={search} />
      <Sort sort={sort} />
    </div>
  );
}
