import mongoose, { Document, Schema } from "mongoose";
import { UserRole } from "../constants/types";

const UserSchema = new Schema(
  {
    id: { type: String, required: true },
    clerkId: { type: String, required: true },
    role: {
      type: String,
      required: true,
      default: UserRole.Regular,
      enum: Object.values(UserRole),
    },
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
      unique: true,
      required: true,
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
    banned: {
      type: Boolean,
      default: false,
    },
    username: {
      type: String,
      lowercase: true,
      trim: true,
      unique: true,
      sparse: true,
    },
    resetPasswordToken: String,
    facebookId: {
      type: String,
      default: "",
    },
    googleId: {
      type: String,
      default: "",
    },
    githubId: {
      type: String,
      default: "",
    },
    image: String,
    imagePublicId: String,
    about: String,
    website: String,
    coverImage: String,
    coverImagePublicId: String,
    isOnline: {
      type: Boolean,
      default: false,
    },
    isProvider: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

export interface IUser extends Document {
  role: string;
  fullName: string;
  email: string;
  emailVerified: boolean;
  banned: boolean;
  username: string;
  resetPasswordToken: string;
  facebookId: string;
  googleId: string;
  githubId: string;
  image: string;
  imagePublicId: string;
  about: string;
  website: string;
  coverImage: string;
  coverImagePublicId: string;
  isOnline: boolean;
  posts: string[];
  likes: string[];
  comments: string[];
  followers: string[];
  following: string[];
  notifications: string[];
  messages: string[];
}

export default mongoose.models?.User || mongoose.model("User", UserSchema);
