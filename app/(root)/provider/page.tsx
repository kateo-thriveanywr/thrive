import PricingFeature from "@/components/shared/PricingFeature";
import SignupSteps from "@/components/shared/SignupSteps";
import { fetchUser } from "@/lib/actions/user.actions";
import { currentUser } from "@clerk/nextjs";

async function BecomeAProvider() {
  const clerkUser = await currentUser();
  if (!clerkUser) return null;
  const userInfo = await fetchUser(clerkUser?.id);
  // if (!userInfo) return <h1>No User Found. You must be a User to signup as a provider.</h1>;
  return (
    <>
      <h1 className="head-text">Join us as a <span className="curve-underline relative">provider</span>!</h1>

      <PricingFeature userId={userInfo?._id} />
      <SignupSteps />
    </>
  );
}

export default BecomeAProvider;
