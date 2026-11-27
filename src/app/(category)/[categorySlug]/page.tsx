import { CatalogSection } from "@widgets/Catalog/CatalogSection";

type params = Promise<{ categorySlug: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function ProductsByCategoryPage({
  params,
  searchParams,
}: {
  params: params;
  searchParams: SearchParams;
}) {
  const { categorySlug } = await params;


  return (
    <CatalogSection
      searchParams={await searchParams}
      categorySlug={categorySlug}
    />
  );
}
