import { notFound } from "next/navigation";
import { Catalog } from "./Catalog";
import {
  getAllProducts,
  getCategory,
  getCategoryProducts,
} from "@entities/product/api/queries";
import { NoProducts, validateProductsQuery } from "@entities/product";

type SearchParams = Record<string, string | string[] | undefined>;
type CatalogSectionProps = {
  searchParams: SearchParams;
  categorySlug?: string;
};

export async function CatalogSection({
  searchParams,
  categorySlug,
}: CatalogSectionProps) {
  const category = categorySlug ? await getCategory(categorySlug) : undefined;

  if (category === null) {
    notFound();
  }

  const title = category?.name ?? "All products";

  const result = validateProductsQuery(searchParams);

  if (!result.success) {
    if (result.error === "invalid_query") {
      notFound();
    }

    return (
      <Catalog
        title={title}
        catalogQuery={result.data}
        priceError="Invalid price range"
      />
    );
  }

  const data =
    category !== undefined
      ? await getCategoryProducts(category, result.data)
      : await getAllProducts(result.data);

  if (data === null) {
    notFound();
  }

  if (data && data.isCatalogEmpty) {
    return <NoProducts title="No products yet." message="Coming soon." />;
  }

  return (
    <Catalog
      title={title}
      products={data.products}
      totalPages={"totalPages" in data ? data.totalPages : undefined}
      catalogQuery={result.data}
    />
  );
}
