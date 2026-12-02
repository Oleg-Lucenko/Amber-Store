import controlStyles from "../../product-controls.module.scss";
import styles from "./search.module.scss";

type SearchProps = {
  search?: string;
};

export function Search({ search }: SearchProps) {
  return (
    <form method="get" role="search" className={styles.search}>
      <label className={styles.heading}>
        <span>Search products</span>
        <span className={`${styles.inputWrapper} ${controlStyles.control}`}>
          <svg
            className={styles.icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <input
            className={styles.input}
            type="search"
            name="search"
            placeholder="Product name…"
            defaultValue={search}
          />
        </span>
      </label>
      <button type="submit" className={`${styles.submit} ${controlStyles.control}`}>
        Search
      </button>
    </form>
  );
}
