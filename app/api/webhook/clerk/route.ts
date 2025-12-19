// @ts-nocheck
/* eslint-disable camelcase */
// Resource: https://clerk.com/docs/users/sync-data-to-your-backend
// Above article shows why we need webhooks i.e., to sync data to our backend

// Resource: https://docs.svix.com/receiving/verifying-payloads/why
// It's a good practice to verify webhooks. Above article shows why we should do it
import { Webhook, WebhookRequiredHeaders } from "svix";
import { headers } from "next/headers";
import { IncomingHttpHeaders } from "http";
import { clerkClient } from '@clerk/nextjs/server'
import { NextResponse } from "next/server";
import { createUser, deleteClerkUser, updateClerkUser } from "@/lib/actions/user.actions";
// Resource: https://clerk.com/docs/integration/webhooks#supported-events
// Above document lists the supported events
type EventType = "user.created" | "user.updated" | "user.deleted";

type Event = {
  data: Record<string, string | number | Record<string, string>[]>;
  object: "event";
  type: EventType;
};

export const POST = async (request: Request, response: Response) => {
  console.log('Clerk API Post');
  const payload = await request.json();
  const header = headers();

  const heads = {
    "svix-id": header.get("svix-id"),
    "svix-timestamp": header.get("svix-timestamp"),
    "svix-signature": header.get("svix-signature"),
  };

  console.log('Clerk API Post');

  const wh = new Webhook(process.env.NEXT_CLERK_WEBHOOK_SECRET || "");
  let evnt: Event | null = null;

  try {
    evnt = wh.verify(
      JSON.stringify(payload),
      heads as IncomingHttpHeaders & WebhookRequiredHeaders
    ) as Event;
  } catch (err) {
    return NextResponse.json({ message: err }, { status: 400 });
  }

  const eventType: EventType = evnt?.type!;
  if (eventType === "user.created") {
    const { id, first_name, last_name, email_addresses } = evnt?.data ?? {};
    const firstName = first_name ? first_name : "";
    const lastName = last_name ? last_name : "";
    console.log('Creating user from clerk webhook');
    console.log(evnt?.data);
    console.log('First Name:', firstName);
    console.log('Last Name:', lastName);
    const fullName = (firstName.trim() + " " + lastName.trim()).trim();
    const user = {
      clerkId: id,
      fullName: fullName,
      email: email_addresses[0].email_address,
    };
    try {
      const newUser = await createUser(user);
      if (newUser) {
        await clerkClient.users.updateUserMetadata(id, {
          publicMetadata: {
            userId: newUser._id,
          },
        });
      }

      return NextResponse.json({ message: "OK", user: newUser });
    } catch (error: any) {
      return NextResponse.json(
        { message: `Internal Server Error: Failed to create or update user meta. ${error.message}` },
        { status: 500 }
      );
    }
  }

  if (eventType === "user.updated") {
    const { id, first_name, last_name } = evnt.data;

    const user = {
      fullName: first_name + " " + last_name,
    };

    const updatedUser = await updateClerkUser(id, user);

    return NextResponse.json({ message: "OK", user: updatedUser });
  }

  if (eventType === "user.deleted") {
    const { id } = evnt.data;

    const deletedUser = await deleteClerkUser(id!);

    return NextResponse.json({ message: "OK", user: deletedUser });
  }

  return new Response("", { status: 200 });
};
