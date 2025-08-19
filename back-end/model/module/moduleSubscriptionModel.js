import mongoose from "mongoose";

const userModuleSubscriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    moduleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Module",
      required: true,
    },
    userDetailsId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserDetails",
    },
    subscriptionPlan: {
      type: String,
      enum: ["free", "trial", "basic", "premium", "enterprise"],
      required: true,
    },
    startDate: {
      type: Date,
      default: Date.now,
    },
    endDate: {
      type: Date,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    // NEW: Credit system (can be total or per module depending on design)
    creditsRemaining: {
      type: Number,
      default: 0, // For free users, maybe 0 unless daily reset gives some
    },
    // NEW: Track daily usage
    dailyUsage: {
      date: {
        type: Date,
        default: Date.now,
      },
      searchesUsed: {
        type: Number,
        default: 0,
      },
    },
    paymentInfo: {
      paymentMethod: String,
      transactionId: String,
      amount: Number,
      status: {
        type: String,
        enum: ["pending", "completed", "failed", "refunded"],
        default: "pending",
      },
    },
    additionalNotes: {
      type: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("UserModuleSubscription", userModuleSubscriptionSchema);
