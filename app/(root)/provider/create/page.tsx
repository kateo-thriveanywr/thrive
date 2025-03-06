import { currentUser } from "@clerk/nextjs";
import ProviderEdit from "@/app/components/forms/ProviderEdit"
import { fetchUser } from "@/lib/actions/user.actions";

const CreateProvider = async () => {
  const user = await currentUser();
  if (!user) return null;
  const userInfo = await fetchUser(user.id);
  if (!userInfo) return <section><h1>No User Found.</h1></section>;

  return (
    <ProviderEdit userId={userInfo._id} provider={null} btnTitle="Create Provider" />
  )
}

export default CreateProvider