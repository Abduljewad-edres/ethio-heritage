import mongoose from 'mongoose';

const contributionSchema = new mongoose.Schema(
  {
    contributorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    institutionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Institution',
      default: null,
    },
    heritageRecordId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'HeritageRecord',
      default: null,
    },
    submissionType: {
      type: String,
      enum: ['new', 'edit', 'correction'],
      default: 'new',
    },
    submittedContent: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    changeSummary: {
      type: String,
      default: '',
    },
    submissionStatus: {
      type: String,
      enum: ['pending', 'under_review', 'changes_requested', 'approved', 'rejected'],
      default: 'pending',
      index: true,
    },
    assignedReviewerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    submittedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
    reviewedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

export const Contribution = mongoose.model('Contribution', contributionSchema);

