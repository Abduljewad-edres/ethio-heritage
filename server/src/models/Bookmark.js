import mongoose from 'mongoose';

const bookmarkSchema = new mongoose.Schema(
  {
    userId: {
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
  },
  { timestamps: true }
);

bookmarkSchema.index({ userId: 1, heritageRecordId: 1 }, { unique: true });

export const Bookmark = mongoose.model('Bookmark', bookmarkSchema);

