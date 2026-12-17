import mongoose from 'mongoose';

const documentFileSchema = new mongoose.Schema(
  {
    originalName: {
      type: String,
      required: true,
    },
    mimeType: {
      type: String,
      required: true,
    },
    size: {
      type: Number,
      default: 0,
    },
    data: {
      type: Buffer,
      required: true,
    },
  },
  { timestamps: true }
);

export const DocumentFile = mongoose.model('DocumentFile', documentFileSchema);
