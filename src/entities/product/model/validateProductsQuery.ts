import type { CatalogQuery } from "./types";

const AVAILABLE_KEYS: Array<keyof CatalogQuery> = [
  "page",
  "sort",
  "minPrice",
  "maxPrice",
  "search",
];

type ValidationSuccess = {
  success: true;
  data: CatalogQuery;
};

type InvalidQuery = {
  success: false;
  error: "invalid_query";
};

type InvalidPrice = {
  success: false;
  error: "invalid_price_range";
  data: CatalogQuery;
};

type ValidationResult = ValidationSuccess | InvalidQuery | InvalidPrice;

export function validateProductsQuery(
  query: Record<string, string | string[] | undefined>,
): ValidationResult {
  const queryKeys = Object.keys(query);

  if (
    !queryKeys.every((key) =>
      AVAILABLE_KEYS.some((availableKey) => availableKey === key),
    )
  ) {
    return {
      success: false,
      error: "invalid_query",
    };
  }

  const validatedParams: CatalogQuery = {
    page: 1,
  };

  if (query.page !== undefined) {
    if (typeof query.page !== "string") {
      return {
        success: false,
        error: "invalid_query",
      };
    }

    const page = Number(query.page);

    if (!Number.isInteger(page) || page <= 0) {
      return {
        success: false,
        error: "invalid_query",
      };
    }

    validatedParams.page = page;
  }

  if (query.sort !== undefined) {
    if (query.sort !== "asc" && query.sort !== "desc") {
      return {
        success: false,
        error: "invalid_query",
      };
    }

    validatedParams.sort = query.sort;
  }

  for (const key of ["minPrice", "maxPrice"] as const) {
    const rawPrice = query[key];

    if (rawPrice === undefined || rawPrice === "") {
      continue;
    }

    if (typeof rawPrice !== "string" || rawPrice.trim() === "") {
      return {
        success: false,
        error: "invalid_query",
      };
    }

    const price = Number(rawPrice);
    if (
      !Number.isFinite(price) ||
      price < 0 ||
      !Number.isSafeInteger(Math.round(price * 100))
    ) {
      return {
        success: false,
        error: "invalid_query",
      };
    }

    validatedParams[key] = price;
  }



  if (query.search !== undefined) {
    if (typeof query.search !== "string") {
      return { success: false, error: "invalid_query" };
    }

    const search = query.search.trim();

    if (search.length > 40) {
      return { success: false, error: "invalid_query" };
    }

    if (search !== "") {
      validatedParams.search = search;
    }
  }

  if (
    validatedParams.minPrice !== undefined &&
    validatedParams.maxPrice !== undefined &&
    validatedParams.minPrice > validatedParams.maxPrice
  ) {
    return {
      success: false,
      error: "invalid_price_range",
      data: validatedParams,
    };
  }
  
  return {
    success: true,
    data: validatedParams,
  };
}
