import Stripe from "stripe";
import { headers } from "next/headers";

import { IncomingHttpHeaders } from "http";

import { NextApiRequest, NextApiResponse } from "next";
import { NextRequest, NextResponse } from "next/server";

import { stripe } from "@/lib/utils";
import {
  createSubscription,
  updateSubscription,
} from "@/lib/actions/subscription.actions";

export const POST = async (req: Request) => {
  let event: Stripe.Event;
  try {
    const sig = headers().get("stripe-signature") as string;
    const body = await req.text();
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error: any) {
    console.log(`Stripe Webhook Error message: ${error.message}`);
    return NextResponse.json({
      error: `Stripe Webhook Error: ${error.message}`,
      status: 400,
    });
  }

  const session = event.data.object as Stripe.Checkout.Session;
  console.log("event type", event.type);
  if (event.type === "checkout.session.completed") {
    const subscription = await stripe.subscriptions.retrieve(
      session.subscription as string
    );

    if (!session?.metadata?.userId) {
      console.log(`Webhook Error: UserId is required`);
      return NextResponse.json({
        error: `Stripe Webhook Error: User id is required`,
        status: 400,
      });
    }

    await createSubscription(session?.metadata?.userId, subscription);
    return NextResponse.json({ message: "created Subscription" });
  }

  if (
    event.type === "invoice.payment_succeeded" ||
    event.type === "customer.subscription.updated"
  ) {
    const subscription = await stripe.subscriptions.retrieve(
      session.subscription as string
    );
    await updateSubscription(subscription);
    return NextResponse.json({ message: "updated Subscription" });
  }
  console.log("event.type", event.type);
  return NextResponse.json({
    error: `Stripe Webhook Error: event.type not handled.`,
    status: 400,
  });
};

const buffer = (req: NextApiRequest) => {
  return new Promise<Buffer>((resolve, reject) => {
    const chunks: Buffer[] = [];

    req.on("data", (chunk: Buffer) => {
      chunks.push(chunk);
    });

    req.on("end", () => {
      resolve(Buffer.concat(chunks));
    });

    req.on("error", reject);
  });
};
