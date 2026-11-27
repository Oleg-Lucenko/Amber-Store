import DiscountsSlider from "@widgets/discount-items/DiscountsSlider";
import { CatalogSection } from "@widgets/Catalog/CatalogSection";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function HomePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {

  return (
    <>
      <DiscountsSlider />
      <CatalogSection
        searchParams={await searchParams}
      />
    </>
  );
}
