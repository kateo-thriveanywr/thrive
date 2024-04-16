import Stripe from "stripe";
import { headers } from "next/headers";

import { IncomingHttpHeaders } from "http";

import {NextApiRequest, NextApiResponse} from 'next';
import { NextRequest, NextResponse } from "next/server";

import { stripe } from "@/lib/utils";
import { createUser, updateUser } from "@/lib/actions/user.actions";
import { createSubscription, updateSubscription } from "@/lib/actions/subscription.actions";

export const POST = async (req: Request) => {
  let event: Stripe.Event;
  try {
    const sig = headers().get('stripe-signature') as string;
    const body = await req.text();
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (error: any) {
    console.log(`Stripe Webhook Error message: ${error.message}`);
    return NextResponse.json({ error: `Stripe Webhook Error: ${error.message}`, status: 400 })
  }

  const session = event.data.object as Stripe.Checkout.Session;

  if (event.type === 'checkout.session.completed') {
    const subscription = await stripe.subscriptions.retrieve(session.subscription as string);

    if (!session?.metadata?.userId) {
      console.log(`Webhook Error:44 UserId is required`);
      return NextResponse.json({ error: `Stripe Webhook Error: User id is required`, status: 400 })
    }

    await createSubscription(session?.metadata?.userId, subscription);
    console.log("created subscription");
    return NextResponse.json({ message: "created Subscription" });
  }

  if (event.type === 'invoice.payment_succeeded') {
    const subscription = await stripe.subscriptions.retrieve(session.subscription as string);
    await updateSubscription(subscription);
    console.log("updated subscription");
    return NextResponse.json({ message: "updated Subscription" });
  }
  console.log('event.type', event.type);
  return NextResponse.json({ error: `Stripe Webhook Error: event.type not handled.`, status: 400 })
}

// export const config = {
//   api: {
//     bodyParser: false,
//   },
// };

const buffer = (req: NextApiRequest) => {
  return new Promise<Buffer>((resolve, reject) => {
    const chunks: Buffer[] = [];

    req.on('data', (chunk: Buffer) => {
      chunks.push(chunk);
    });

    req.on('end', () => {
      resolve(Buffer.concat(chunks));
    });

    req.on('error', reject);
  });
};

// export default handler;

// export const POST = async (request: Request) => {
//   const payload = await request.json();
//   const header = headers();

//     const heads = {
//       "svix-id": header.get("svix-id"),
//       "svix-timestamp": header.get("svix-timestamp"),
//       "svix-signature": header.get("svix-signature"),
//     };
//     // Activate Webhook in the Clerk Dashboard.
//     // After adding the endpoint, you'll see the secret on the right side.
//     const wh = new Webhook(process.env.NEXT_CLERK_WEBHOOK_SECRET || "");

//     let evnt: Event | null = null;

//     try {
//       evnt = wh.verify(
//         JSON.stringify(payload),
//         heads as IncomingHttpHeaders & WebhookRequiredHeaders
//       ) as Event;
//     } catch (err) {
//       console.log(err, payload);
//       return NextResponse.json({ message: err }, { status: 400 });
//     }

//     const eventType: EventType = evnt?.type!;

//   if (eventType === "user.created") {
//     const { id, first_name, last_name, email_addresses } = evnt?.data ?? {};
//     const newUser = {
//       clerkId: id,
//       fullName: first_name + " " + last_name,
//       email: email_addresses[0].email_address
//     }
//     try {
//       await createUser(newUser.clerkId, newUser.fullName, newUser.email);

//       return NextResponse.json({ message: "User created" }, { status: 201 });
//     } catch (err) {
//       console.log(err);
//       return NextResponse.json(
//         { message: "Internal Server Error" },
//         { status: 500 }
//       );
//     }
//   }

//   // Listen organization creation event
//   if (eventType === "organization.created") {
//     // Resource: https://clerk.com/docs/reference/backend-api/tag/Organizations#operation/CreateOrganization
//     // Show what evnt?.data sends from above resource
//     const { id, name, slug, logo_url, image_url, created_by } =
//       evnt?.data ?? {};

//     try {
//       // @ts-ignore
//       await createCommunity(
//         // @ts-ignore
//         id,
//         name,
//         slug,
//         logo_url || image_url,
//         "org bio",
//         created_by
//       );

//       return NextResponse.json({ message: "User created" }, { status: 201 });
//     } catch (err) {
//       console.log(err);
//       return NextResponse.json(
//         { message: "Internal Server Error" },
//         { status: 500 }
//       );
//     }
//   }

//   // Listen organization invitation creation event.
//   // Just to show. You can avoid this or tell people that we can create a new mongoose action and
//   // add pending invites in the database.
//   if (eventType === "organizationInvitation.created") {
//     try {
//       // Resource: https://clerk.com/docs/reference/backend-api/tag/Organization-Invitations#operation/CreateOrganizationInvitation
//       console.log("Invitation created", evnt?.data);

//       return NextResponse.json(
//         { message: "Invitation created" },
//         { status: 201 }
//       );
//     } catch (err) {
//       console.log(err);

//       return NextResponse.json(
//         { message: "Internal Server Error" },
//         { status: 500 }
//       );
//     }
//   }

//   // Listen organization membership (member invite & accepted) creation
//   if (eventType === "organizationMembership.created") {
//     try {
//       // Resource: https://clerk.com/docs/reference/backend-api/tag/Organization-Memberships#operation/CreateOrganizationMembership
//       // Show what evnt?.data sends from above resource
//       const { organization, public_user_data } = evnt?.data;
//       console.log("created", evnt?.data);

//       // @ts-ignore
//       await addMemberToCommunity(organization.id, public_user_data.user_id);

//       return NextResponse.json(
//         { message: "Invitation accepted" },
//         { status: 201 }
//       );
//     } catch (err) {
//       console.log(err);

//       return NextResponse.json(
//         { message: "Internal Server Error" },
//         { status: 500 }
//       );
//     }
//   }

//   // Listen member deletion event
//   if (eventType === "organizationMembership.deleted") {
//     try {
//       // Resource: https://clerk.com/docs/reference/backend-api/tag/Organization-Memberships#operation/DeleteOrganizationMembership
//       // Show what evnt?.data sends from above resource
//       const { organization, public_user_data } = evnt?.data;
//       console.log("removed", evnt?.data);

//       // @ts-ignore
//       await removeUserFromCommunity(public_user_data.user_id, organization.id);

//       return NextResponse.json({ message: "Member removed" }, { status: 201 });
//     } catch (err) {
//       console.log(err);

//       return NextResponse.json(
//         { message: "Internal Server Error" },
//         { status: 500 }
//       );
//     }
//   }

//   // Listen organization update event
//   if (eventType === "organization.updated") {
//     try {
//       // Resource: https://clerk.com/docs/reference/backend-api/tag/Organizations#operation/UpdateOrganization
//       // Show what evnt?.data sends from above resource
//       const { id, logo_url, name, slug } = evnt?.data;
//       console.log("updated", evnt?.data);

//       // @ts-ignore
//       await updateCommunityInfo(id, name, slug, logo_url);

//       return NextResponse.json({ message: "Member removed" }, { status: 201 });
//     } catch (err) {
//       console.log(err);

//       return NextResponse.json(
//         { message: "Internal Server Error" },
//         { status: 500 }
//       );
//     }
//   }

//   // Listen organization deletion event
//   if (eventType === "organization.deleted") {
//     try {
//       // Resource: https://clerk.com/docs/reference/backend-api/tag/Organizations#operation/DeleteOrganization
//       // Show what evnt?.data sends from above resource
//       const { id } = evnt?.data;
//       console.log("deleted", evnt?.data);

//       // @ts-ignore
//       await deleteCommunity(id);

//       return NextResponse.json(
//         { message: "Organization deleted" },
//         { status: 201 }
//       );
//     } catch (err) {
//       console.log(err);

//       return NextResponse.json(
//         { message: "Internal Server Error" },
//         { status: 500 }
//       );
//     }
//   }
// };
