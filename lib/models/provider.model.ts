import mongoose, { Schema } from "mongoose";

const ProviderSchema = new Schema(
  {
    providerName: String,
    address1: String,
    address2: String,
    city: String,
    province: String,
    postal: String,
    lat: Number,
    lon: Number,
    keywords: String,
    about: String,
    licenseState: String,
    licenseInfo: String,
    licenseVerified: Boolean,
    backgroundCheck: Boolean,
    active: Boolean,
    approved: Boolean,
    website: String,
    image: String,
    imagePublicId: String,
    coverImage: String,
    coverImagePublicId: String,
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    amenities: [
      {
        type: String,
        ref: "Amenity",
      },
    ],
    conditions: [
      {
        type: String,
        ref: "Condition",
      },
    ],
    services: [
      {
        type: String,
        ref: "Service",
      },
    ],
    insurance: [
      {
        type: String,
        ref: "Insurance",
      },
    ],
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Provider ||
  mongoose.model("Provider", ProviderSchema);
