import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    passwordHash: {
      type: String,
      required: [true, 'Password hash is required'],
    },
    role: {
      type: String,
      enum: ['user', 'historian', 'institution', 'admin'],
      default: 'user',
      index: true,
    },
    accountStatus: {
      type: String,
      enum: ['active', 'pending', 'suspended', 'rejected'],
      default: 'active',
      index: true,
    },
    preferredLanguage: {
      type: String,
      enum: ['en', 'om', 'am'],
      default: 'en',
    },
    profileImage: {
      type: String,
      default: '',
    },
    bio: {
      type: String,
      default: '',
    },
    registrationDetails: {
      phone: { type: String, default: '' },
      city: { type: String, default: '' },
      region: { type: String, default: '' },
      country: { type: String, default: 'Ethiopia' },
      occupation: { type: String, default: '' },
      highestDegree: { type: String, default: '' },
      universityName: { type: String, default: '' },
      graduationYear: { type: String, default: '' },
      academicSpecialization: { type: String, default: '' },
      affiliationInstitution: { type: String, default: '' },
      yearsOfExperience: { type: Number, default: 0 },
      publicationsOrLinks: { type: String, default: '' },
      motivationStatement: { type: String, default: '' },
      institutionName: { type: String, default: '' },
      institutionType: { type: String, default: '' },
      registrationNumber: { type: String, default: '' },
      yearEstablished: { type: String, default: '' },
      representativeTitle: { type: String, default: '' },
      contactPhone: { type: String, default: '' },
      address: { type: String, default: '' },
      website: { type: String, default: '' },
    },
    supportingDocuments: [
      {
        title: { type: String, default: '' },
        documentType: { type: String, default: 'education' },
        fileUrl: { type: String, default: '' },
        fileName: { type: String, default: '' },
        mimeType: { type: String, default: '' },
      },
    ],
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);

