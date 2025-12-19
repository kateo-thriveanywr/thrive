import mongoose, { Document, ObjectId, Schema } from "mongoose";
import { UserRole } from "../constants/types";

const UserSchema = new Schema<IUser>(
  {
    _id: { type: Schema.Types.ObjectId, required: true },
    userId: { type: Schema.Types.ObjectId, required: true },
    clerkId: { type: String, required: true },
    role: {
      type: String,
      required: true,
      default: UserRole.Regular,
      enum: Object.values(UserRole),
    },
    fullName: {
      type: String,
      required: false,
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
    termsAgreed: {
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
    postal: String,
    bio: String,
    lat: Number,
    lon: Number,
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
  userId: ObjectId;
  clerkId: string;
  role: string;
  fullName: string;
  email: string;
  emailVerified: boolean;
  termsAgreed: boolean;
  banned: boolean;
  resetPasswordToken: string;
  image: string;
  imagePublicId: string;
  postal: string;
  bio: string;
  lat: Number;
  lon: Number;
  website: string;
  coverImage: string;
  coverImagePublicId: string;
  isOnline: boolean;
  isProvider: boolean;
}

export default mongoose.models?.User || mongoose.model("User", UserSchema);
