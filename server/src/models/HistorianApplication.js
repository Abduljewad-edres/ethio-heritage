import mongoose from 'mongoose';

const historianApplicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    academicSpecialization: {
      type: String,
      default: 'Ethiopian Cultural & Historical Studies',
    },
    affiliationInstitution: {
      type: String,
      default: 'Independent Scholar / Researcher',
    },
    yearsOfExperience: {
      type: Number,
      default: 1,
    },
    motivationStatement: {
      type: String,
      default: '',
    },
    professionalBiography: {
      type: String,
      default: '',
    },
    qualifications: {
      type: String,
      default: 'Credentials submitted during registration',
    },
    areasOfExpertise: [
      {
        type: String,
      },
    ],
    supportingDocuments: [
      {
        title: String,
        fileUrl: String,
      },
    ],
    applicationStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
      index: true,
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    reviewNotes: {
      type: String,
      default: '',
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
    reviewedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

export const HistorianApplication = mongoose.model('HistorianApplication', historianApplicationSchema);


