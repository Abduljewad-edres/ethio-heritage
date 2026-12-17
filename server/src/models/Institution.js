import mongoose from 'mongoose';

const institutionSchema = new mongoose.Schema(
  {
    institutionName: {
      type: String,
      required: true,
      trim: true,
    },
    institutionType: {
      type: String,
      enum: ['museum', 'cultural_center', 'research_organization', 'heritage_institution', 'university', 'other'],
      default: 'cultural_center',
    },
    description: {
      type: String,
      default: '',
    },
    contactEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    contactPhone: {
      type: String,
      default: '',
    },
    address: {
      type: String,
      default: '',
    },
    region: {
      type: String,
      default: '',
    },
    website: {
      type: String,
      default: '',
    },
    registrationNumber: {
      type: String,
      default: '',
    },
    yearEstablished: {
      type: String,
      default: '',
    },
    representativeTitle: {
      type: String,
      default: '',
    },
    supportingDocuments: [
      {
        title: { type: String, default: '' },
        documentType: { type: String, default: 'license' },
        fileUrl: { type: String, default: '' },
        fileName: { type: String, default: '' },
        mimeType: { type: String, default: '' },
      },
    ],
    representativeUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    verificationStatus: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'pending',
      index: true,
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    verifiedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

export const Institution = mongoose.model('Institution', institutionSchema);

