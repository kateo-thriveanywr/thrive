import { currentUser } from "@clerk/nextjs";
import ProviderEdit from "@/app/components/forms/ProviderEdit";
import { fetchUser } from "@/lib/actions/user.actions";
import { fetchProvider } from "@/lib/actions/provider.actions";

const EditProvider = async ({ params }: { params: { id: string } }) => {
  const clerkUser = await currentUser();
  if (!clerkUser) return null;
  const userInfo = await fetchUser(clerkUser.id);
  if (!userInfo)
    return (
      <section>
        <h1>No User Found.</h1>
      </section>
    );
  const provider = await fetchProvider(params.id);
  if (!userInfo._id === provider.user.toString())
    return (
      <section>
        <h1>Not Authorized to edit this provider.</h1>
      </section>
    );

  return (
    <ProviderEdit
      userId={userInfo._id}
      provider={provider}
      btnTitle="Edit Provider"
    />
  );
};

export default EditProvider;
