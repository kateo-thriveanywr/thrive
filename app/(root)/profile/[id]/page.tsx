import Link from "next/link";
import Image from "next/image";
import { currentUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { fetchUser } from "@/lib/actions/user.actions";
import { fetchProviderByUser } from "@/lib/actions/provider.actions";
import { profileTabs } from "@/constants";

// import ThreadsTab from "@/components/shared/ThreadsTab";
import ProfileHeader from "@/components/shared/ProfileHeader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

async function Page({ params }: { params: { id: string } }) {
  const clerkUser = await currentUser();
  if (!clerkUser) return null;
  const userInfo = await fetchUser(params.id);
  if (!userInfo)
    return (
      <section>
        <h1>No User Found.</h1>
      </section>
    );
  // if (!userInfo?.onboarded) redirect("/onboarding");

  let provider = null;
  if (userInfo.isProvider) {
    //get provider id
    provider = await fetchProviderByUser(userInfo._id);
  }
  return (
    <section>
      <ProfileHeader authUserId={clerkUser.id} profile={userInfo} />

      <div className="mt-9">
        {params.id === userInfo.userId.id && (
          <Link href={`/profile/${userInfo.userId}/edit`}>
            <div className="flex cursor-pointer gap-3 rounded-lg px-4 py-2">
              <Image
                src="/assets/edit.svg"
                alt="logout"
                width={16}
                height={16}
              />
              <p className="max-sm:hidden">Edit Your Profile</p>
            </div>
          </Link>
        )}

        {userInfo.clerkId === clerkUser.id && !userInfo.isProvider && (
          <Link href={`/provider/sign-up/${userInfo.userId}`}>
            <div className="flex cursor-pointer gap-3 rounded-lg px-4 py-2">
              <Image
                src="/assets/edit.svg"
                alt="logout"
                width={16}
                height={16}
              />
              <p className="max-sm:hidden">Add A Provider</p>
            </div>
          </Link>
        )}

        {userInfo.clerkId === clerkUser.id && userInfo.isProvider && !provider && (
          <Link href="/provider/create">
            <div className="flex cursor-pointer gap-3 rounded-lg px-4 py-2">
              <Image
                src="/assets/edit.svg"
                alt="logout"
                width={16}
                height={16}
              />
              <p className="max-sm:hidden">Create Provider</p>
            </div>
          </Link>
        )}

        {userInfo.clerkId === clerkUser.id && userInfo.isProvider && provider && (
          <Link href={`/provider/${provider._id}`}>
            <div className="flex cursor-pointer gap-3 rounded-lg px-4 py-2">
              <Image
                src="/assets/edit.svg"
                alt="logout"
                width={16}
                height={16}
              />
              <p className="max-sm:hidden">Provider View</p>
            </div>
          </Link>
        )}
      </div>
    </section>
  );
}
export default Page;
