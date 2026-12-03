import mongoose from 'mongoose';

const multilingualSchema = new mongoose.Schema(
  {
    en: { type: String, default: '' },
    om: { type: String, default: '' },
    am: { type: String, default: '' },
  },
  { _id: false }
);

const storySchema = new mongoose.Schema(
  {
    heritageRecordId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'HeritageRecord',
      default: null,
      index: true,
    },
    title: {
      type: multilingualSchema,
      required: true,
    },
    narratorName: {
      type: String,
      required: true,
    },
    narratorConsent: {
      type: Boolean,
      default: true,
    },
    storyText: {
      type: multilingualSchema,
      required: true,
    },
    language: {
      type: String,
      default: 'en',
    },
    audioUrl: {
      type: String,
      default: '',
    },
    videoUrl: {
      type: String,
      default: '',
    },
    collectionLocation: {
      type: String,
      default: '',
    },
    collectionDate: {
      type: Date,
      default: Date.now,
    },
    sourceInformation: {
      type: String,
      default: '',
    },
    accessLevel: {
      type: String,
      enum: ['public', 'restricted'],
      default: 'public',
      index: true,
    },
    contributorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  { timestamps: true }
);

export const Story = mongoose.model('Story', storySchema);

