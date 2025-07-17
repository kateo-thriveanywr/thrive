import PricingFeature from "@/components/shared/PricingFeature";
import SignupSteps from "@/components/shared/SignupSteps";
import { fetchUser } from "@/lib/actions/user.actions";
import { currentUser } from "@clerk/nextjs";

async function BecomeAProvider() {
  const clerkUser = await currentUser();
  let userInfo = null;
  if (clerkUser) {
    userInfo = await fetchUser(clerkUser.id);
  }
  return (
    <>
      <h1 className="head-text">Join us as a <span className="curve-underline relative">provider</span>!</h1>
      <p>Welcome to Thrive Everyone. We hope we can support you on your journey of private practice.
We want to make sure to give you all the necessary information up front so that you can make
the best-informed decision about utilizing our services. We want to disrupt the healthcare
system by empowering both clients AND providers to live their best lives. We are so glad you
are considering using our platform to advertise your private practice, and we are believe that
our patent pending search filters will help your future clients find you, their ideal practitioner.</p>
      <p className="py-2">At this time, we are offering 6 months of free services to the first 5 providers that are registered
in the same zip code. After 6 months of free services, you will be automatically billed the
standard monthly rate of $19.99. Once your schedule is full you may freeze your account for up
to 3 months at no charge, but then there will be a standard processing fee of $4.99 per month
until you re-initiate our services.</p>
      <p>To get started, please complete your onboarding process. Please make sure to be thorough
with checking the search filters that apply to your practice. Some of them seem redundant, but
we want to make sure that clients are able to find EXACTLY what they are looking for.</p>
      


      <PricingFeature userId={userInfo?._id} />
      <SignupSteps />
    </>
  );
}

export default BecomeAProvider;
