"use client";

import { ArrowRight, CircleCheck } from "lucide-react";
import { useState } from "react";
import {
  SignedIn,
  SignedOut,
  SignInButton,
} from "@clerk/nextjs";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { subscribeAsProvider } from "@/lib/actions/user.actions";

interface PricingFeature {
  text: string;
}

interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: string;
  yearlyPrice: string;
  features: PricingFeature[];
  button: {
    text: string;
    url: string;
  };
}

interface PricingFeatureProps {
  userId?: string;
  heading?: string;
  description?: string;
  plans?: PricingPlan[];
}

function PricingFeature({
  userId = "",
  heading = "Pricing",
  description = "Check out our affordable pricing plans.",
  plans = [
    {
      id: "plus",
      name: "Thrive Everywhere",
      description: "",
      monthlyPrice: "$19.99",
      yearlyPrice: "$200",
      features: [
        // { text: "Up to 5 team members" },
        { text: "Listing in our directory" },
        { text: "Standard Support" },
      ],
      button: {
        text: "Purchase",
        url: "",
      },
    }
    // ,
    // {
    //   id: "pro",
    //   name: "Pro",
    //   description: "Featured listing",
    //   monthlyPrice: "$9",
    //   yearlyPrice: "$7",
    //   features: [
    //     // { text: "Unlimited team members" },
    //     { text: "Featured listing in our directory" },
    //     { text: "Priority support" },
    //   ],
    //   button: {
    //     text: "Purchase",
    //     url: "",
    //   },
    // },
  ],
}: PricingFeatureProps) {
  const [isYearly, setIsYearly] = useState(false);
  const [loading, setLoading] = useState(false);

  const signUpAsProvider = async (price: number) => {
    try {
      setLoading(true);
      const response = await subscribeAsProvider(userId, price, isYearly);
      window.location.href = response;
    } catch (error) {
      console.error(
        "Something went wrong when trying to sign up as a provider.",
        error
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className="py-3">
      <div className="container">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center">
          <h1 className="head-text">
            <span className="curve-underline relative">{heading}</span>
          </h1>
          {description && <p className="text-muted-foreground lg:text-xl">{description}</p>}
          <div className="flex items-center gap-3 text-lg">
            Monthly
            <Switch
              checked={isYearly}
              onCheckedChange={() => setIsYearly(!isYearly)}
            />
            Yearly
          </div>
          <div className="flex flex-col items-stretch gap-6 md:flex-row">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                className="flex w-80 flex-col justify-between text-left"
              >
                <CardHeader>
                  <CardTitle>
                    <p>{plan.name}</p>
                  </CardTitle>
                  {plan.description && <p className="text-sm text-muted-foreground">
                    {plan.description}
                  </p>}
                  <span className="text-4xl font-bold">
                    {isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  <p className="text-muted-foreground">
                    Billed{" "}
                    {isYearly
                      ? `$${Number(plan.yearlyPrice.slice(1))} annually - 2 free months!`
                      : `$${Number(plan.monthlyPrice.slice(1))} monthly`}
                  </p>
                </CardHeader>
                <CardContent>
                  <Separator className="mb-6" />
                  {plan.id === "pro" && (
                    <p className="mb-3 font-semibold">
                      Everything in Plus, and:
                    </p>
                  )}
                  <ul className="space-y-4">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <CircleCheck className="size-4" />
                        <span>{feature.text}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="mt-auto">
                  <SignedIn>
                    <Button className="login_btn ms-2 ms-xl-0" onClick={() => signUpAsProvider(isYearly ? Number(plan.yearlyPrice.slice(1)) : Number(plan.monthlyPrice.slice(1)))}>
                      <>
                        <span className="ms-2 d-none d-sm-inline-block">{plan.button.text}</span>
                        <ArrowRight className="ml-2 size-4" />
                      </>
                    </Button>
                  </SignedIn>
                  <SignedOut>
                    <SignInButton>
                      <button className="login_btn ms-2 ms-xl-0">
                        <ArrowRight className="ml-2 size-4" />
                        <span className="ms-2 d-none d-sm-inline-block">{plan.button.text}</span>
                      </button>
                    </SignInButton>
                  </SignedOut>

                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingFeature;
