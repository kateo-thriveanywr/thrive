"use client";
import React, { useState } from "react";
// import useRouter from "next/router";
import { Button } from "@/components/ui/button";
import { manageSubscription } from "@/lib/actions/subscription.actions";
import { formatDateString, getDaysLeft } from "@/lib/utils";

interface Props {
  providerId: string;
  subscription: any;
}

const ManageSubscription = ({ providerId, subscription }: Props) => {
  const [loading, setLoading] = useState();
  // const router = useRouter();

  const handleUpdateClick = async () => {
    try {
      const response = await manageSubscription(providerId, subscription);
      window.location.href = response;
    } catch (error) {
      console.error(
        "Something went wrong when trying to update subscription.",
        error
      );
    }
  };

  const daysLeft = getDaysLeft(subscription.stripeCurrentPeriodEnd);

  return (
    <>
      <p className="mt-6 max-w-lg text-base-regular">
        Subscription Ends: {formatDateString(subscription.stripeCurrentPeriodEnd)} <br />
        {(daysLeft === 0 ) ? "Your subscription has expired." : `${daysLeft} days left in your subscription.`}
      </p>
      <Button disabled={loading} color="primary" onClick={handleUpdateClick}>
        Manage Subscription
      </Button>
    </>
  );
};

export default ManageSubscription;
