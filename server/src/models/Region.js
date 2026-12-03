import mongoose from 'mongoose';

const multilingualSchema = new mongoose.Schema(
  {
    en: { type: String, default: '' },
    om: { type: String, default: '' },
    am: { type: String, default: '' },
  },
  { _id: false }
);

const regionSchema = new mongoose.Schema(
  {
    name: {
      type: multilingualSchema,
      required: true,
    },
    regionCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    description: {
      type: multilingualSchema,
      default: () => ({ en: '', om: '', am: '' }),
    },
    parentRegionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Region',
      default: null,
    },
    geographicInformation: {
      latitude: { type: Number, default: 9.145 },
      longitude: { type: Number, default: 40.4897 },
      capital: { type: String, default: '' },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export const Region = mongoose.model('Region', regionSchema);

