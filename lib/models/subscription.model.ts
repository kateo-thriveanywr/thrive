import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const SubscriptionSchema = new Schema(
  {
    userId: {
      type: String,
      default: '',
    },
    stripeCustomerId: {
      type: String,
      default: '',
    },
    stripeSubscriptionId: {
      type: String,
      default: '',
    },
    stripePriceId: {
      type: String,
      default: '',
    },
    stripeCurrentPeriodEnd: {
      type: Date,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models?.Subscription || mongoose.model('Subscription', SubscriptionSchema);
