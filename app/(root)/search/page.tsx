import Searchbar from "@/components/shared/Searchbar";
import Pagination from "@/components/shared/Pagination";

import { fetchProviders } from "@/lib/actions/provider.actions";
import ProviderCard from "@/app/components/cards/ProviderCard";
import { Provider } from "@/lib/constants/types";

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
      <p className="head-text">Find a <span className="curve-underline relative">Private Practice Clinician</span> Near You</p>
      <p>
        We hope that we can support you on your healthcare journey. To
        get started, simply check the services, conditions, or symptoms that you are wanting to have
        addressed by a private practice healthcare provider. You may use the search button to find
        exactly what you are looking for, or simply browse through our all-encompassing list of options.
        Once you have completed your search, the list of providers in your area will populate. As we are
        just getting started, there may not yet be registered providers in your area. If you enter your
        email address, we can contact you once an appropriate provider has registered in your area.</p>
      <p className="pt-2 mb-10">Thanks for supporting our grass-roots business that is hoping to transform the healthcare
        experience!</p>
      <Searchbar routeType="search" placeholder="Search for Providers" searchParam={searchParams.q} resultCount={result.providers.length} />

      <div className="mt-4 flex flex-col gap-9">
        {searchParams.q && result.providers.length === 0 ? (
          <p className="no-result">No Result for {`"${searchParams.q}"`}</p>
        ) : (
          <>
            {result.providers.map((provider: Provider) => (
              <ProviderCard key={provider._id} provider={provider} />
            ))}
          </>
        )}
      </div>

      {/* <Pagination
        path="search"
        pageNumber={searchParams?.page ? +searchParams.page : 1}
        isNext={result.isNext}
      /> */}
    </section>
  );
}

export default Page;
