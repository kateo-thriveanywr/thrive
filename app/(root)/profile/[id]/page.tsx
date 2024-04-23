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
  const user = await currentUser();
  if (!user) return null;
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
      <ProfileHeader authUserId={user.id} profile={userInfo} />

      <div className="mt-9">
        {params.id === user.id && (
          <Link href={`/profile/${user.id}/edit`}>
            <div className="flex cursor-pointer gap-3 rounded-lg bg-dark-3 px-4 py-2">
              <Image
                src="/assets/edit.svg"
                alt="logout"
                width={16}
                height={16}
              />
              <p className="text-light-2 max-sm:hidden">Edit Your Profile</p>
            </div>
          </Link>
        )}

        {userInfo.id === user.id && !userInfo.isProvider && (
          <Link href={`/provider/sign-up/${user.id}`}>
            <div className="flex cursor-pointer gap-3 rounded-lg bg-dark-3 px-4 py-2">
              <Image
                src="/assets/edit.svg"
                alt="logout"
                width={16}
                height={16}
              />
              <p className="text-light-2 max-sm:hidden">Add A Provider</p>
            </div>
          </Link>
        )}

        {userInfo.id === user.id && userInfo.isProvider && !provider && (
          <Link href="/provider/create">
            <div className="flex cursor-pointer gap-3 rounded-lg bg-dark-3 px-4 py-2">
              <Image
                src="/assets/edit.svg"
                alt="logout"
                width={16}
                height={16}
              />
              <p className="text-light-2 max-sm:hidden">Create Provider</p>
            </div>
          </Link>
        )}

        {userInfo.id === user.id && userInfo.isProvider && provider && (
          <Link href={`/provider/${provider._id}`}>
            <div className="flex cursor-pointer gap-3 rounded-lg bg-dark-3 px-4 py-2">
              <Image
                src="/assets/edit.svg"
                alt="logout"
                width={16}
                height={16}
              />
              <p className="text-light-2 max-sm:hidden">Provider View</p>
            </div>
          </Link>
        )}

        {/* <Tabs defaultValue="threads" className="w-full">
          <TabsList className="tab">
            {profileTabs.map((tab) => (
              <TabsTrigger key={tab.label} value={tab.value} className="tab">
                <Image
                  src={tab.icon}
                  alt={tab.label}
                  width={24}
                  height={24}
                  className="object-contain"
                />
                <p className="max-sm:hidden">{tab.label}</p>

                {tab.label === "Threads" && (
                  <p className="ml-1 rounded-sm bg-light-4 px-2 py-1 !text-tiny-medium text-light-2">
                    {userInfo.threads.length}
                  </p>
                )}
              </TabsTrigger>
            ))}
          </TabsList>
          {profileTabs.map((tab) => (
            <TabsContent
              key={`content-${tab.label}`}
              value={tab.value}
              className="w-full text-light-1"
            >
              <ThreadsTab
                currentUserId={user.id}
                accountId={userInfo.id}
                accountType="User"
              />
            </TabsContent>
          ))}
        </Tabs> */}
      </div>
    </section>
  );
}
export default Page;
