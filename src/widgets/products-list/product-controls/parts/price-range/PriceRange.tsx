import controlStyles from "../../product-controls.module.scss";
import styles from "./price-range.module.scss";

type PriceRangeProps = {
  minPrice?: number;
  maxPrice?: number;
  priceError?: string;
};

export function PriceRange({
  minPrice,
  maxPrice,
  priceError,
}: PriceRangeProps) {
  return (
    <form method="get" className={styles.priceRange}>
      <span className={styles.heading}>Price range</span>
      <div className={styles.fields}>
        <label className={`${styles.field} ${controlStyles.control}`}>
          <span>From, $</span>
          <input
            name="minPrice"
            type="number"
            min="0"
            step="0.01"
            defaultValue={minPrice}
            placeholder="0.00"
          />
        </label>
        <label className={`${styles.field} ${controlStyles.control}`}>
          <span>To, $</span>
          <input
            name="maxPrice"
            type="number"
            min="0"
            step="0.01"
            defaultValue={maxPrice}
            placeholder="Any"
          />
        </label>

        <button type="submit" className={`${styles.apply} ${controlStyles.control}`}>
          Apply
        </button>
      </div>
      {priceError && <p className={styles.priceError}>{priceError}</p>}
    </form>
  );
}
