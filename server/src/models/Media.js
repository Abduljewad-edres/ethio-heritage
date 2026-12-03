import mongoose from 'mongoose';

const multilingualSchema = new mongoose.Schema(
  {
    en: { type: String, default: '' },
    om: { type: String, default: '' },
    am: { type: String, default: '' },
  },
  { _id: false }
);

const mediaSchema = new mongoose.Schema(
  {
    storageProvider: {
      type: String,
      enum: ['local', 'cloudinary', 's3', 'external'],
      default: 'local',
    },
    storageKey: {
      type: String,
      default: '',
    },
    mediaUrl: {
      type: String,
      required: true,
    },
    mediaType: {
      type: String,
      enum: ['image', 'audio', 'video', 'document', 'panorama360'],
      default: 'image',
      index: true,
    },
    title: {
      type: String,
      default: '',
    },
    caption: {
      type: multilingualSchema,
      default: () => ({ en: '', om: '', am: '' }),
    },
    altText: {
      type: multilingualSchema,
      default: () => ({ en: '', om: '', am: '' }),
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    copyrightOwner: {
      type: String,
      default: 'Public Cultural Heritage / Community Archive',
    },
    licenseType: {
      type: String,
      enum: ['CC-BY', 'CC-BY-SA', 'Public Domain', 'All Rights Reserved', 'Educational Use'],
      default: 'CC-BY-SA',
    },
    consentStatus: {
      type: Boolean,
      default: true,
    },
    moderationStatus: {
      type: String,
      enum: ['approved', 'pending', 'flagged'],
      default: 'approved',
      index: true,
    },
  },
  { timestamps: true }
);

export const Media = mongoose.model('Media', mediaSchema);

