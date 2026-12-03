import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema(
  {
    reporterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    heritageRecordId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'HeritageRecord',
      required: true,
      index: true,
    },
    reportType: {
      type: String,
      enum: ['incorrect_info', 'inappropriate_content', 'copyright_concern', 'broken_media', 'translation_error', 'other'],
      default: 'incorrect_info',
    },
    description: {
      type: String,
      required: true,
    },
    reportStatus: {
      type: String,
      enum: ['pending', 'under_review', 'resolved', 'dismissed'],
      default: 'pending',
      index: true,
    },
    assignedAdminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    resolutionNotes: {
      type: String,
      default: '',
    },
    resolvedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

export const Report = mongoose.model('Report', reportSchema);

