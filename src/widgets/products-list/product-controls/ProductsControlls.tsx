"use client";

import { Sort } from "./parts/sort/Sort";
import { PriceSort } from "@entities/product/model/types";
import { PriceRange } from "./parts/price-range/PriceRange";
import styles from "./product-controlls.module.scss";

type ControllsProps = {
  sort?: PriceSort | undefined;
  minPrice?: number;
  maxPrice?: number;
  priceError?: string;
};

export function ProductsControlls({
  sort,
  minPrice,
  maxPrice,
  priceError,
}: ControllsProps) {


  return (
    <div className={styles.controls}>
      <div>
      <PriceRange minPrice={minPrice} maxPrice={maxPrice} priceError={priceError} />
      </div>
      <Sort sort={sort} />
    </div>
  );
}
