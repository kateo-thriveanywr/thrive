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
    resetPasswordToken: String,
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
  resetPasswordToken: string;
  image: string;
  imagePublicId: string;
  about: string;
  website: string;
  coverImage: string;
  coverImagePublicId: string;
  isOnline: boolean;
  isProvider: boolean;
}

export default mongoose.models?.User || mongoose.model("User", UserSchema);
