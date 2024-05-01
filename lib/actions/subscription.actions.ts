"use server";
import mongoose from "mongoose";
import { connectToDB } from "../mongoose";
import Subscription from "../models/subscription.model";
import { updateUser } from "./user.actions";
import { stripe } from "../utils";

export const getSubscription = async (id: string): Promise<any> => {
  try {
    connectToDB();
    const subscription = await Subscription.findOne({ userId: id });
    return JSON.parse(JSON.stringify(subscription));
  } catch (error: any) {
    throw new Error(`Failed to get Subscription: ${error.message}`);
  }
};

export const createSubscription = async (
  userId: string,
  subscription: any
): Promise<any> => {
  try {
    connectToDB();
    const newSubscription = await new Subscription({
      userId: userId,
      stripeSubscriptionId: subscription.id,
      stripeCustomerId: subscription.customer as string,
      stripePriceId: subscription.items.data[0].price.id,
      stripeCurrentPeriodEnd: new Date(subscription.current_period_end * 1000),
    }).save();

    const updatedUser = await updateUser(userId, { isProvider: true });
    return JSON.parse(JSON.stringify(newSubscription));
  } catch (error: any) {
    throw new Error(`Failed to create Subscription: ${error.message}`);
  }
};

export const updateSubscription = async (subscription: any): Promise<any> => {
  try {
    connectToDB();
    const updatedSubscription = await Subscription.findOneAndUpdate(
      { stripeSubscriptionId: subscription.id },
      {
        stripePriceId: subscription.items.data[0].price.id,
        stripeCurrentPeriodEnd: new Date(
          subscription.current_period_end * 1000
        ),
      }
    );
    return JSON.parse(JSON.stringify(updatedSubscription));
  } catch (error: any) {
    throw new Error(`Failed to update Subscription: ${error.message}`);
  }
};

export const manageSubscription = async (
  providerId: string,
  subscription: any
): Promise<any> => {
  try {
    console.log("manage subscription", subscription);
    const successUrl = `${process.env.PUBLIC_APP_URL}/provider/${providerId}`;
    if (subscription.stripeCustomerId) {
      const stripeSession = await stripe.billingPortal.sessions.create({
        customer: subscription.stripeCustomerId,
        return_url: successUrl,
      });
      console.log(
        "have sub and customer id, getting new session",
        stripeSession
      );
      return stripeSession.url;
    }
  } catch (error: any) {
    throw new Error(`Failed to update Subscription: ${error.message}`);
  }
};
