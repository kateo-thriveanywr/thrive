"use server";
import mongoose from "mongoose";
import { connectToDB } from "../mongoose";
import User from "../models/user.model";

export const getAuthUser = async (id: string): Promise<any> => {
  const user = await User.findOneAndUpdate(
    { _id: id },
    { isOnline: true }
  ).select("-password");

  return user;
};

export async function fetchUser(userId: string) {
  try {
    connectToDB();
    return await User.findOne({ id: userId });
  } catch (error: any) {
    throw new Error(`Failed to fetch user: ${error.message}`);
  }
}

// export const getUserById = async (id: string): Promise<any> => {
//   const user = await User.findOne({ _id: id }).select("-password");
//   return user;
// };

export const getUserByEmail = async (email: string): Promise<any> => {
  const user = await User.findOne({ email });
  return user;
};

export const getUserByUsername = async (username: string): Promise<any> => {
  const user = await User.findOne({ username }).select("-password");
  return user;
};

export const updateUserIsOnline = async (
  userId: string,
  isOnline: boolean
): Promise<any> => {
  const user = await User.findOneAndUpdate({ _id: userId }, { isOnline });
  return user;
};

export const updateUserResetPasswordToken = async (
  userId: string,
  token: string
): Promise<any> => {
  const user = await User.findOneAndUpdate(
    { _id: userId },
    { resetPasswordToken: token }
  );
  return user;
};

export const createUser = async (
  clerkId: string,
  fullName: string,
  email: string
): Promise<any> => {
  connectToDB();
  console.log('createUser', clerkId, fullName, email);
  const user = await User.create({
    id: clerkId,
    clerkId,
    role: 'Regular',
    fullName,
    email
  });
  return user;
};

// export const getUsers = async (
//   offset: number,
//   limit: number,
//   authUserId?: string,
//   emailVerified?: boolean,
//   hideBannedUsers?: boolean,
//   searchQuery?: string
// ): Promise<any> => {
//   const query = { _id: { $ne: authUserId } };
//   if (emailVerified) {
//     query.emailVerified = emailVerified;
//   }
//   if (hideBannedUsers) {
//     query.banned = { $ne: true };
//   }
//   if (searchQuery) {
//     query["$or"] = [
//       { username: new RegExp(searchQuery, "i") },
//       { fullName: new RegExp(searchQuery, "i") },
//       { email: new RegExp(searchQuery, "i") },
//     ];
//   }

//   const users = User.find(query)
//     .select("-password")
//     .skip(offset)
//     .limit(limit)
//     .sort({ createdAt: "desc" });
//   return users;
// };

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
  console.log("id", id);
  console.log("fields to update", fieldsToUpdate);
  connectToDB();
  const user = await User.findOneAndUpdate(
    { _id: id },
    { ...fieldsToUpdate },
    { new: true, onboarded: true }
  );
  return user;
};

export const deleteUser = async (id: string): Promise<any> => {
  const user = await User.findByIdAndRemove(id);
  return user;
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

  return user;
};
