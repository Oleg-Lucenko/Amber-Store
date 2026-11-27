import { CatalogSection } from "@widgets/Catalog/CatalogSection";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function AllProductsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return <CatalogSection searchParams={await searchParams} />;
}
