import Searchbar from "@/components/shared/Searchbar";
import Pagination from "@/components/shared/Pagination";

import { fetchProviders } from "@/lib/actions/provider.actions";
import ProviderCard from "@/app/components/cards/ProviderCard";

async function Page({
  searchParams,
}: {
  searchParams: { [key: string]: string | undefined };
}) {
  const result = await fetchProviders({
    searchString: searchParams.q,
    pageNumber: searchParams?.page ? +searchParams.page : 1,
    pageSize: 25,
  });

  return (
    <section>
      <h1 className="head-text mb-10">Search</h1>

      <Searchbar routeType="search" placeholder="Search for Providers" />

      <div className="mt-4 flex flex-col gap-9">
        {searchParams.q && result.providers.length === 0 ? (
          <p className="no-result">No Result for {`"${searchParams.q}"`}</p>
        ) : (
          <>
            {searchParams.q && (
              <h3 className="text-heading4-medium text-light-1">
                Results: {result.providers.length}
              </h3>
            )}
            {result.providers.map((provider) => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
          </>
        )}
      </div>

      <Pagination
        path="search"
        pageNumber={searchParams?.page ? +searchParams.page : 1}
        isNext={result.isNext}
      />
    </section>
  );
}

export default Page;
