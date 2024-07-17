import Link from "next/link";
import { currentUser } from "@clerk/nextjs";
// import { redirect } from "next/navigation";
import Image from "next/image";
import useRouter from "next/router";
// import Provider from "../../components/Provider";
// import ProviderEdit from "../../components/Provider/ProviderEdit";
// import { Container, Empty, Spacing } from "../../components/ui";
import Seo from "@/components/shared/Seo";
import { fetchProvider } from "@/lib/actions/provider.actions";
import { fetchUser } from "@/lib/actions/user.actions";
import { getSubscription } from "@/lib/actions/subscription.actions";
// import ProviderHeader from "@/app/components/shared/ProviderHeader";
import { Button } from "@/app/components/ui/button";
import ProviderCard from "@/app/components/cards/ProviderCard";
import ManageSubscription from "@/app/components/shared/ManageSubscription";
import { getDistanceFromProvider } from "@/lib/location";

async function ProviderPage({ params }: { params: { id: string } }) {
  // const [loading, setLoading] = useState(false);
  const user = await currentUser();
  // if (!user) return null;
  let userInfo = null;
  let subscription = null;
  if (user) {
    userInfo = await fetchUser(user?.id);
    subscription = await getSubscription(userInfo.id);
  }

  const provider = await fetchProvider(params.id);
  if (!provider) {
    return (
      <section>
        <h1>Oops! Provider not found.</h1>
      </section>
    );
  }

  // console.log(subscription);

  return (
    <section>
      <Seo title={provider.name} image={provider.image} />
      {/* <ProviderHeader authUserId={user?.id} provider={provider} /> */}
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
        <p className="mt-6 max-w-lg text-base-regular text-light-2">
          {provider.about}
        </p>
      </div>
      {userInfo && provider.user.toString() === userInfo?._id && (
        <>
          <Link href={`/provider/${provider._id}/edit`}>
            <div className="flex cursor-pointer gap-3 rounded-lg bg-dark-3 px-4 py-2">
              <Image
                src="/assets/edit.svg"
                alt="logout"
                width={16}
                height={16}
              />
              <p className="text-light-2 max-sm:hidden py-4">
                Edit Your Provider Info
              </p>
            </div>
          </Link>
          {subscription && (
            <ManageSubscription
              providerId={provider._id}
              subscription={subscription}
            />
          )}
          <p className="text-light-2 max-sm:hidden py-4">
            {getDistanceFromProvider(
              provider.lat,
              provider.lon,
              userInfo.lat,
              userInfo.lon
            )}
          </p>
        </>
        // <Button
        //   className="user-card_btn"
        //   onClick={() => {
        //     redirect(`/provider/${params.id}/edit`);
        //   }}
        // >
        //   Edit
        // </Button>
      )}
    </section>
  );
}

export default ProviderPage;
