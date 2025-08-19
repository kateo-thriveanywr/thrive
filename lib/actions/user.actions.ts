"use server";
import mongoose from "mongoose";
import { connectToDB } from "../mongoose";
import User from "../models/user.model";
import { getSubscription } from "./subscription.actions";
import { stripe } from "../utils";

export const getAuthUser = async (_id: string): Promise<any> => {
  const user = await User.findOneAndUpdate(
    { _id: _id },
    { isOnline: true }
  ).select("-password");

  return JSON.parse(JSON.stringify(user));
};

export async function fetchUser(userId: string) {
  try {
    if (userId) {
      // this could be undefined, and then get a user with id: undefined.
      connectToDB();
      let user = null;
      if (userId.substring(0, 5) === 'user_') {
        // lookupField = "clerkId";
        user = await User.findOne({ clerkId: userId });
      } else {
        user = await User.findOne({ _id: userId });
      }
      // const user = await User.findOne({ $lookupField: userId });
      return JSON.parse(JSON.stringify(user));
    }
  } catch (error: any) {
    throw new Error(`Failed to fetch user: ${error.message}`);
  }
}

export async function fetchAdminUser(id: string) {
  try {
    if (id) {
      // this could be undefined, and then get a user with id: undefined.
      connectToDB();
      const user = await User.findOne({ clerkId: id, role: {"$in": ["Admin", "Super Admin"]} });
      return JSON.parse(JSON.stringify(user));
    }
  } catch (error: any) {
    throw new Error(`Failed to fetch admin user: ${error.message}`);
  }
}

export const subscribeAsProvider = async (userId: string, price: number, isYearly: boolean): Promise<any> => {
  try {
    if (!userId) {
      throw new Error(`No user to connect to stripe.`);
    }
    const user = await fetchUser(userId);
    const successUrl = `${process.env.PUBLIC_APP_URL}/provider/create`;
    const cancelUrl = `${process.env.PUBLIC_APP_URL}/profile/${userId}`;
    const subscription = await getSubscription(userId);
    const unitAmount = price * 100;
    const paymentInterval = isYearly ? "year" : "month";

    if (subscription && subscription.stripeCustomerId) {
      const stripeSession = await stripe.billingPortal.sessions.create({
        customer: subscription.stripeCustomerId,
        return_url: successUrl,
      });
      return stripeSession.url;
    }

    const stripeSession = await stripe.checkout.sessions.create({
      success_url: successUrl,
      cancel_url: cancelUrl,
      payment_method_types: ["card"],
      mode: "subscription",
      billing_address_collection: "auto",
      customer_email: user.email,
      client_reference_id: userId,
      line_items: [
        {
          price_data: {
            currency: "USD",
            product_data: {
              name: "Thrive Everywhere",
              description: "Thrive Provider Subscription",
            },
            unit_amount: unitAmount,
            recurring: {
              interval: paymentInterval,
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        userId: userId,
      },
    });
    return stripeSession.url;
  } catch (error) {
    console.log("[STRIPE_ERROR]", error);
    // return res.status(ErrorCodes.Internal).send(ErrorMessages.Generic);
  }
};

// export const getUserById = async (id: string): Promise<any> => {
//   const user = await User.findOne({ _id: id }).select("-password");
//   return user;
// };

export const getUserByEmail = async (email: string): Promise<any> => {
  const user = await User.findOne({ email });
  return JSON.parse(JSON.stringify(user));
};

export const updateUserIsOnline = async (
  userId: string,
  isOnline: boolean
): Promise<any> => {
  const user = await User.findOneAndUpdate({ _id: userId }, { isOnline });
  return JSON.parse(JSON.stringify(user));
};

export const updateUserResetPasswordToken = async (
  userId: string,
  token: string
): Promise<any> => {
  const user = await User.findOneAndUpdate(
    { _id: userId },
    { resetPasswordToken: token }
  );
  return JSON.parse(JSON.stringify(user));
};

export const createUser = async (
  user: { clerkId: string; fullName: string; email: string; }): Promise<any> => {
  const newUserId = new mongoose.Types.ObjectId();
  console.log("Create User", newUserId);
  connectToDB();
  try {
    const userCreated = await User.create({
      _id: newUserId,
      userId: newUserId,
      clerkId: user.clerkId,
      role: "Regular",
      fullName: user.fullName,
      email: user.email,
    });
    console.log("After Create", userCreated);
    return JSON.parse(JSON.stringify(userCreated));
  } catch (error: any) {
    throw new Error(`Failed to create user: ${error.message}`);
  }
};

export const countUsers = async (): Promise<any> => {
  const total = await User.countDocuments({});
  const verified = await User.countDocuments({ emailVerified: true });
  return { total, verified };
};

export const onlineUsers = async (userId?: string): Promise<any> => {
  const users = User.find({
    isOnline: true,
    _id: { $ne: userId },
    banned: { $ne: true },
  }).select("-password");
  return users;
};

export const getNewMembers = async (userId?: string): Promise<any> => {
  const users = User.find({ _id: { $ne: userId }, banned: { $ne: true } })
    .select("-password")
    .limit(3)
    .sort({ createdAt: -1 });
  return users;
};

export const updateUser = async (
  id: string,
  fieldsToUpdate: any
): Promise<any> => {
  console.log(`Update User ${id}`);
  connectToDB();
  const user = await User.findOneAndUpdate(
    { _id: id },
    { ...fieldsToUpdate },
    { new: true, onboarded: true }
  );
  return JSON.parse(JSON.stringify(user));
};

export const updateClerkUser = async (
  id: string,
  fieldsToUpdate: any
): Promise<any> => {
  console.log(`Update Clerk User ${id}`);
  connectToDB();
  const user = await User.findOneAndUpdate(
    { clerkId: id },
    { ...fieldsToUpdate },
    { new: true, onboarded: true }
  );
  return JSON.parse(JSON.stringify(user));
};

// export const deleteUser = async (id: string): Promise<any> => {
//   // const user = await User.findByIdAndRemove(id);
//   const user = await User.deleteOne({ id: id });
//   return JSON.parse(JSON.stringify(user));
// };

export const deleteClerkUser = async (id: string): Promise<any> => {
  const user = await User.deleteOne({ clerkId: id });
  return JSON.parse(JSON.stringify(user));
};

export const updateUserBanned = async (
  id: string,
  banned: boolean
): Promise<any> => {
  const user = await User.findOneAndUpdate(
    { _id: id },
    { banned: banned },
    { new: true }
  );

  return JSON.parse(JSON.stringify(user));
};
