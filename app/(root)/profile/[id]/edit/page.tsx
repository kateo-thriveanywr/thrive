import { currentUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";

import { fetchUser } from "@/lib/actions/user.actions";
import AccountProfile from "@/components/forms/AccountProfile";

async function Page({ params }: { params: { id: string } }) {
  const clerkUser = await currentUser();
  if (!clerkUser) return null;
  const userInfo = await fetchUser(params.id);
  if (!userInfo) return <section><h1>No User Found.</h1></section>;

  return (
    <>
      <h1 className='head-text'>Edit Profile</h1>
      <p className='mt-3 text-base-regular'>Make any changes to your profile and then click the 'Edit Profile' button to save your changes.</p>

      <section className='mt-12'>
        <AccountProfile user={userInfo} btnTitle='Edit Profile' />
      </section>
    </>
  );
}

export default Page;
