import mongoose from 'mongoose';

const multilingualSchema = new mongoose.Schema(
  {
    en: { type: String, default: '' },
    om: { type: String, default: '' },
    am: { type: String, default: '' },
  },
  { _id: false }
);

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: multilingualSchema,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    description: {
      type: multilingualSchema,
      default: () => ({ en: '', om: '', am: '' }),
    },
    parentCategoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      default: null,
    },
    icon: {
      type: String,
      default: 'landmark',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export const Category = mongoose.model('Category', categorySchema);

