import PricingFeature from "@/components/shared/PricingFeature";
import SignupSteps from "@/components/shared/SignupSteps";
import { currentUser } from "@clerk/nextjs";

async function BecomeAProvider() {
  const clerkUser = await currentUser();
  return (
    <>
      <h1 className="head-text">Join us as a <span className="curve-underline relative">provider</span>!</h1>

      <PricingFeature clerkUserId={clerkUser?.id} />
      <SignupSteps />
    </>
  );
}

export default BecomeAProvider;
