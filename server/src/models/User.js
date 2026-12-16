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
      academicSpecialization: { type: String, default: '' },
      affiliationInstitution: { type: String, default: '' },
      yearsOfExperience: { type: Number, default: 0 },
      motivationStatement: { type: String, default: '' },
      institutionName: { type: String, default: '' },
      institutionType: { type: String, default: '' },
      contactPhone: { type: String, default: '' },
      region: { type: String, default: '' },
      address: { type: String, default: '' },
      website: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);

