import PageHero from "@/app/components/shared/PageHero";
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
     <PageHero title="Join us as a Provider" imgPath="/assets/img/header/04.jpg" className="bg-provider" />
     <div className="my-12 w-screen">
        <div className="max-w-screen-xl px-4 mx-auto">
          <h2 className="text-heading3-bold py-2">Welcome to Thrive Everywhere!</h2>
          <p>We are honored to support you on your journey of private practice. Our mission is to disrupt the
            healthcare system by empowering both clients and providers to live their best lives. With our
            patent-pending search filters, your ideal clients will be able to find you with ease.</p>
          <h2 className="text-heading3-bold py-2">Transparent Pricing</h2>

          <p>We believe in giving you all the details upfront so you can make the best decision for your practice.</p>
          <ul>
            <li><span className="text-base-semibold">Founding Provider Offer:</span> The first <span className="text-base-semibold">5 providers in each zip code</span> will receive <span className="text-base-semibold">3 months of services completely free.</span></li>
            <li><span className="text-base-semibold">Introductory Rate:</span> After your free trial, your subscription will continue at the chosen rate.</li>
            <li><span className="text-base-semibold">Account Flexibility:</span> If you ever need to pause your subscription, simply reach out —  we&apos;ll work with you to find the best solution.</li>
          </ul>
          <h2 className="text-heading3-bold py-2">Getting Started</h2>
          <p>To begin, complete your onboarding process and carefully select the search filters that describe
            your practice.While some may appear similar, each one is designed to help your future clients
            find exactly what they&apos;re looking for.</p>
          <p>We&apos;re so glad you&apos;re considering Thrive to showcase your private practice, and we look forward
            to helping you grow!</p>
          <PricingFeature userId={userInfo?._id} />
          <SignupSteps />
        </div>
      </div>
    </>
  );
}

export default BecomeAProvider;
