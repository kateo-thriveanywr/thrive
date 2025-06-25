import Link from "next/link";
import Image from "next/image";
import { currentUser } from "@clerk/nextjs";
import { fetchUser } from "@/lib/actions/user.actions";
import { fetchProviderByUser } from "@/lib/actions/provider.actions";
import ProfileHeader from "@/components/shared/ProfileHeader";
import Seo from "@/app/components/shared/Seo";
import ProviderCard from "@/app/components/cards/ProviderCard";
import ManageSubscription from "@/app/components/shared/ManageSubscription";
import { getDistanceFromProvider } from "@/lib/location";
import { getSubscription } from "@/lib/actions/subscription.actions";

async function AccountPage({ params }: { params: { id: string } }) {
    // Check if the user is currently logged in
    const clerkUser = await currentUser();
    if (!clerkUser) return null;
    // Get the user info for the id in the url
    const userInfo = await fetchUser(params.id);
    if (!userInfo)
        return (
            <section>
                <h1>No User Found.</h1>
            </section>
        );
    // If the user is a provider get the provider info
    let provider, subscription = null;
    if (userInfo.isProvider) {
        provider = await fetchProviderByUser(userInfo._id);
        subscription = await getSubscription(userInfo._id);
    }

    return (
        <>
            <div className="flex">
                <h1 className="head-text text-left">Profile</h1>
                <Link href={`/profile/${userInfo._id}/edit`}>
                    <div className="flex cursor-pointer gap-3 rounded-lg px-4 py-2">
                        <Image
                            src="/assets/edit.svg"
                            alt="logout"
                            width={16}
                            height={16}
                        />
                        <p className="max-sm:hidden">Edit</p>
                    </div>
                </Link>            </div>
            <section>
                <ProfileHeader authUserId={userInfo.clerkId} profile={userInfo} />

                <div className="mt-9">
                    {userInfo.clerkId === clerkUser.id && !userInfo.isProvider && (
                        <Link href={`/provider`}>
                            <div className="flex cursor-pointer gap-3 rounded-lg px-4 py-2">
                                <Image
                                    src="/assets/edit.svg"
                                    alt="logout"
                                    width={16}
                                    height={16}
                                />
                                <p className="max-sm:hidden">Sign Up as a Provider</p>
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

                </div>
            </section>

            {userInfo.clerkId === clerkUser.id && userInfo.isProvider && provider && (
                <>
                    <div className="flex">
                        <h1 className="head-text text-left">Provider</h1>
                        <Link href={`/provider/${provider._id}/edit`}>
                            <div className="flex cursor-pointer gap-3 rounded-lg px-4 py-2">
                                <Image
                                    src="/assets/edit.svg"
                                    alt="logout"
                                    width={16}
                                    height={16}
                                />
                                <p className="max-sm:hidden">Edit</p>
                            </div>
                        </Link>
                    </div>
                    <section>
                        <Seo title={provider.name} image={provider.image} />
                        <div className="flex w-full flex-col justify-start">
                            {provider.coverImage && (
                                <Image
                                    src={provider.coverImage}
                                    alt="cover image"
                                    width="600"
                                    height="400"
                                />
                            )}
                            <ProviderCard provider={provider} showView={false} />
                            <p className="mt-6 max-w-lg text-base-regular">
                                {provider.about}
                            </p>
                        </div>
                        <p className="max-sm:hidden py-4">
                            {getDistanceFromProvider(
                                provider.lat,
                                provider.lon,
                                userInfo.lat,
                                userInfo.lon
                            )}
                        </p>
                    </section>

                    <div className="flex">
                        <h1 className="head-text text-left">Subscription</h1>
                    </div>
                    <section>
                        {/* User Info:{JSON.stringify(userInfo)}<br />
                        Provider:{JSON.stringify(provider)}<br />
                        Subscription:{JSON.stringify(subscription)}<br /> */}
                        {userInfo && provider.user.toString() === userInfo?._id && subscription && (
                            <ManageSubscription
                                providerId={provider._id}
                                subscription={subscription}
                            />
                        )}
                    </section>
                </>
            )}
            {/* {userInfo.clerkId === clerkUser.id && !userInfo.isProvider && 
                <h3>You are not signed up as a provider</h3>
            } */}

            {/* <h4>DEBUG:({userInfo.clerkId} === {clerkUser.id})</h4>
            <h4>::{JSON.stringify(userInfo)}</h4>
            <h4>::{JSON.stringify(clerkUser)}</h4> */}
        </>
    );
}
export default AccountPage;
