import { redirect } from "next/navigation";
import { currentUser } from "@clerk/nextjs";

import Searchbar from "@/components/shared/Searchbar";
import Pagination from "@/components/shared/Pagination";

import { fetchProviders } from "@/lib/actions/provider.actions";
import { fetchUser } from "@/lib/actions/user.actions";
import ProviderCard from "@/app/components/cards/ProviderCard";

async function Page({
  searchParams,
}: {
  searchParams: { [key: string]: string | undefined };
}) {
  const user = await currentUser();
  if (!user) return null;

  const userInfo = await fetchUser(user.id);
  if (!userInfo?.onboarded) redirect("/onboarding");

  const result = await fetchProviders({
    searchString: searchParams.q,
    pageNumber: searchParams?.page ? +searchParams.page : 1,
    pageSize: 25,
  });

  return (
    <section>
      <h1 className="head-text mb-10">Search</h1>

      <Searchbar routeType="search" placeholder="Search for Providers" />

      <div className="mt-14 flex flex-col gap-9">
        {searchParams.q && result.providers.length === 0 ? (
          <p className="no-result">No Result for {`"${searchParams.q}"`}</p>
        ) : (
          <>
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
