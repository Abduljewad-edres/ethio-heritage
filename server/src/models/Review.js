import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    contributionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Contribution',
      required: true,
      index: true,
    },
    reviewerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    decision: {
      type: String,
      enum: ['approved', 'rejected', 'changes_requested'],
      required: true,
    },
    comments: {
      type: String,
      required: true,
    },
    sourceAssessment: {
      type: String,
      enum: ['verified_primary', 'verified_secondary', 'unverified', 'insufficient_sources'],
      default: 'verified_primary',
    },
    reviewedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  { timestamps: true }
);

export const Review = mongoose.model('Review', reviewSchema);

