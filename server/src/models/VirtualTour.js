import mongoose from 'mongoose';

const hotspotSchema = new mongoose.Schema(
  {
    x: { type: Number, required: true }, // percentage 0 - 100
    y: { type: Number, required: true }, // percentage 0 - 100
    title: { type: String, required: true },
    text: { type: String, required: true },
  },
  { _id: false }
);

const virtualTourSchema = new mongoose.Schema(
  {
    title: {
      en: { type: String, required: true },
      om: { type: String, default: '' },
      am: { type: String, default: '' },
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    region: {
      type: String,
      required: true,
      trim: true,
      default: 'Ethiopia',
    },
    heritageRecordId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'HeritageRecord',
      default: null,
    },
    imageUrl: {
      type: String,
      required: true,
      trim: true,
    },
    thumbnailUrl: {
      type: String,
      default: '',
      trim: true,
    },
    description: {
      en: { type: String, default: '' },
      om: { type: String, default: '' },
      am: { type: String, default: '' },
    },
    hotspots: [hotspotSchema],
    order: {
      type: Number,
      default: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

virtualTourSchema.index({ isActive: 1, order: 1 });

export const VirtualTour = mongoose.model('VirtualTour', virtualTourSchema);
export default VirtualTour;
