import mongoose from 'mongoose';

const multilingualSchema = new mongoose.Schema(
  {
    en: { type: String, default: '' },
    om: { type: String, default: '' },
    am: { type: String, default: '' },
  },
  { _id: false }
);

const referenceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    author: { type: String, default: '' },
    year: { type: String, default: '' },
    url: { type: String, default: '' },
  },
  { _id: false }
);

const photoItemSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    caption: { type: String, default: '' },
    photographer: { type: String, default: '' },
  },
  { _id: false }
);

const locationSchema = new mongoose.Schema(
  {
    region: { type: String, default: '' },
    zone: { type: String, default: '' },
    woreda: { type: String, default: '' },
    city: { type: String, default: '' },
    specificLocality: { type: String, default: '' },
    latitude: { type: Number, default: 9.0 },
    longitude: { type: Number, default: 38.7 },
    elevation: { type: String, default: '' },
  },
  { _id: false }
);

const visitingInfoSchema = new mongoose.Schema(
  {
    bestTime: { type: String, default: '' },
    openHours: { type: String, default: '' },
    entranceFee: { type: String, default: '' },
    guideAvailable: { type: Boolean, default: true },
    tips: { type: String, default: '' },
  },
  { _id: false }
);

const conservationSchema = new mongoose.Schema(
  {
    status: { type: String, default: 'Good' },
    threatLevel: { type: String, enum: ['Low', 'Moderate', 'High', 'Critical'], default: 'Low' },
    conservationNotes: { type: String, default: '' },
  },
  { _id: false }
);

const heritageRecordSchema = new mongoose.Schema(
  {
    title: {
      type: multilingualSchema,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    recordType: {
      type: String,
      enum: [
        'historical_site',
        'culture_tradition',
        'food_coffee',
        'music_arts',
        'festival',
        'arts_crafts',
        'language_literature',
        'oral_history',
      ],
      default: 'historical_site',
      index: true,
    },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
      index: true,
    },
    regionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Region',
      required: true,
      index: true,
    },
    summary: {
      type: multilingualSchema,
      default: () => ({ en: '', om: '', am: '' }),
    },
    descriptions: {
      type: multilingualSchema,
      default: () => ({ en: '', om: '', am: '' }),
    },
    historicalBackground: {
      type: multilingualSchema,
      default: () => ({ en: '', om: '', am: '' }),
    },
    architecturalDetails: {
      type: multilingualSchema,
      default: () => ({ en: '', om: '', am: '' }),
    },
    culturalSignificance: {
      type: multilingualSchema,
      default: () => ({ en: '', om: '', am: '' }),
    },
    location: {
      type: locationSchema,
      default: () => ({ region: '', zone: '', woreda: '', city: '', specificLocality: '', latitude: 9.0, longitude: 38.7, elevation: '' }),
    },
    associatedCommunities: [
      {
        type: String,
      },
    ],
    mediaIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Media',
      },
    ],
    thumbnailUrl: {
      type: String,
      default: '',
    },
    galleryPhotos: [photoItemSchema],
    panoramaUrl: {
      type: String,
      default: '',
    },
    audioUrl: {
      type: String,
      default: '',
    },
    videoUrl: {
      type: String,
      default: '',
    },
    references: [referenceSchema],
    visitingInfo: {
      type: visitingInfoSchema,
      default: () => ({ bestTime: '', openHours: '', entranceFee: '', guideAvailable: true, tips: '' }),
    },
    conservationStatus: {
      type: conservationSchema,
      default: () => ({ status: 'Good', threatLevel: 'Low', conservationNotes: '' }),
    },
    contributorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    institutionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Institution',
      default: null,
    },
    verificationStatus: {
      type: String,
      enum: ['unverified', 'pending', 'verified'],
      default: 'verified',
      index: true,
    },
    publicationStatus: {
      type: String,
      enum: ['draft', 'pending_review', 'published', 'archived', 'rejected'],
      default: 'published',
      index: true,
    },
    visibility: {
      type: String,
      enum: ['public', 'restricted'],
      default: 'public',
      index: true,
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    viewsCount: {
      type: Number,
      default: 0,
    },
    publishedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  { timestamps: true }
);

heritageRecordSchema.index({ 'title.en': 'text', 'title.om': 'text', 'title.am': 'text', 'summary.en': 'text' });

export const HeritageRecord = mongoose.model('HeritageRecord', heritageRecordSchema);

