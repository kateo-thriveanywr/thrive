import PricingFeature from "@/components/shared/PricingFeature";
import SignupSteps from "@/components/shared/SignupSteps";

async function BecomeAProvider() {

    return (
      <>
        <h1 className="head-text">Join us as a <span className="curve-underline relative">provider</span>!</h1>
  
        <PricingFeature />
        <SignupSteps />
      </>
    );
  }
  
  export default BecomeAProvider;
  