import { fetchAdminUser } from "@/lib/actions/user.actions";
import { currentUser } from "@clerk/nextjs";
import { fetchProvidersNeedingApproval } from "@/lib/actions/provider.actions";
import ApproveProvider from "@/app/components/forms/ApproveProvider";
import Pagination from "@/app/components/shared/Pagination";

async function ApproveProvidersPage({
  params,
}: {
  params: { [key: string]: string | undefined };
}) {
  // @ts-ignore
  const { id } = await currentUser();
  const user = await fetchAdminUser(id);
  if (!user) return;
  const result = await fetchProvidersNeedingApproval({
    pageNumber: params?.page ? +params.page : 1,
    pageSize: 25,
  });

  return (
    <section>
      <h1 className="head-text text-left">Providers awaiting Approval</h1>
      <div className="mt-14 flex flex-col gap-9">
        {result.providers.length === 0 ? (
          <p className="no-result">No Providers waiting for approval.</p>
        ) : (
          result.providers.map((provider) => (
            <ApproveProvider
              key={provider.id}
              provider={JSON.parse(JSON.stringify(provider))}
            />
          ))
        )}
      </div>

      <Pagination
        path="search"
        pageNumber={params?.page ? +params.page : 1}
        isNext={result.isNext}
      />
    </section>
  );
}

export default ApproveProvidersPage;
