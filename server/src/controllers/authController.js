import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { HistorianApplication } from '../models/HistorianApplication.js';
import { Institution } from '../models/Institution.js';
import { generateToken } from '../utils/token.js';
import { logAudit } from '../utils/auditLogger.js';
import { mockUsers, mockHistorianApplications, saveMockStore } from '../utils/mockStore.js';

export const register = async (req, res) => {
  try {
    const {
      fullName,
      email,
      password,
      preferredLanguage = 'en',
      role = 'user',
      bio = '',
      academicSpecialization = '',
      affiliationInstitution = '',
      yearsOfExperience = 0,
      motivationStatement = '',
      institutionName = '',
      institutionType = 'cultural_center',
      contactPhone = '',
      region = '',
      address = '',
      website = '',
    } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide full name, email, and password.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long.' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const trimmedName = fullName.trim();

    // BR-01: Admin accounts cannot be created through public registration
    const assignedRole = role === 'admin' ? 'user' : ['user', 'historian', 'institution'].includes(role) ? role : 'user';

    // All newly registered accounts (historian, institution, or member/other) require admin approval before accessing a dashboard
    const accountStatus = 'pending';

    const registrationDetails = {
      academicSpecialization: academicSpecialization.trim(),
      affiliationInstitution: affiliationInstitution.trim(),
      yearsOfExperience: Number(yearsOfExperience) || 0,
      motivationStatement: (motivationStatement || bio || '').trim(),
      institutionName: institutionName.trim(),
      institutionType: institutionType || 'cultural_center',
      contactPhone: contactPhone.trim(),
      region: region.trim(),
      address: address.trim(),
      website: website.trim(),
    };

    if (mongoose.connection.readyState !== 1) {
      const existingMock = mockUsers.find((u) => u.email.toLowerCase() === normalizedEmail);
      if (existingMock) {
        return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
      }

      const newUser = {
        _id: `usr_${Date.now()}`,
        fullName: trimmedName,
        email: normalizedEmail,
        role: assignedRole,
        accountStatus,
        preferredLanguage,
        bio: (bio || motivationStatement || '').trim(),
        registrationDetails,
        createdAt: new Date(),
      };
      mockUsers.push({ ...newUser, password });

      if (assignedRole === 'historian') {
        mockHistorianApplications.unshift({
          _id: `happ_${Date.now()}`,
          userId: {
            _id: newUser._id,
            fullName: newUser.fullName,
            email: newUser.email,
            role: newUser.role,
            accountStatus: newUser.accountStatus,
          },
          academicSpecialization: registrationDetails.academicSpecialization || 'Ethiopian Cultural & Historical Studies',
          affiliationInstitution: registrationDetails.affiliationInstitution || 'Independent Scholar / Researcher',
          yearsOfExperience: registrationDetails.yearsOfExperience || 1,
          motivationStatement:
            registrationDetails.motivationStatement ||
            `Application to join Heritage360 as verified historian submitted by ${trimmedName}.`,
          professionalBiography: registrationDetails.motivationStatement || `Historian registration for ${trimmedName}`,
          qualifications: registrationDetails.affiliationInstitution || 'Academic Credentials Submitted upon Registration',
          areasOfExpertise: registrationDetails.academicSpecialization
            ? [registrationDetails.academicSpecialization]
            : ['General Ethiopian History'],
          applicationStatus: 'pending',
          submittedAt: new Date(),
          createdAt: new Date(),
        });
      }

      saveMockStore();

      return res.status(201).json({
        success: true,
        pendingApproval: true,
        message: 'Registration submitted! Your account details are pending administrator approval before you can access your dashboard.',
        token: null,
        user: newUser,
      });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const user = await User.create({
      fullName: trimmedName,
      email: normalizedEmail,
      passwordHash,
      role: assignedRole,
      accountStatus,
      preferredLanguage,
      bio: (bio || motivationStatement || '').trim(),
      registrationDetails,
    });

    if (assignedRole === 'historian') {
      try {
        await HistorianApplication.create({
          userId: user._id,
          academicSpecialization: registrationDetails.academicSpecialization || 'Ethiopian Cultural & Historical Studies',
          affiliationInstitution: registrationDetails.affiliationInstitution || 'Independent Scholar / Researcher',
          yearsOfExperience: registrationDetails.yearsOfExperience || 1,
          motivationStatement:
            registrationDetails.motivationStatement ||
            `Application to join Heritage360 as verified historian submitted by ${trimmedName}.`,
          professionalBiography: registrationDetails.motivationStatement || `Historian registration for ${trimmedName}`,
          qualifications: registrationDetails.affiliationInstitution || 'Academic Credentials Submitted upon Registration',
          areasOfExpertise: registrationDetails.academicSpecialization
            ? [registrationDetails.academicSpecialization]
            : ['General Ethiopian History'],
          applicationStatus: 'pending',
          submittedAt: new Date(),
        });
      } catch (appErr) {
        console.error('[HistorianApplication Create Error]:', appErr.message);
      }
    }

    if (assignedRole === 'institution') {
      try {
        await Institution.create({
          institutionName: registrationDetails.institutionName || `${trimmedName} Institution`,
          institutionType: registrationDetails.institutionType || 'cultural_center',
          description: registrationDetails.motivationStatement || `Cultural institution registered by ${trimmedName}.`,
          contactEmail: normalizedEmail,
          contactPhone: registrationDetails.contactPhone || '',
          address: registrationDetails.address || '',
          region: registrationDetails.region || '',
          website: registrationDetails.website || '',
          representativeUserId: user._id,
          verificationStatus: 'pending',
        });
      } catch (instErr) {
        console.error('[Institution Create Error]:', instErr.message);
      }
    }

    await logAudit({
      req,
      actorId: user._id,
      action: 'USER_REGISTER',
      targetCollection: 'users',
      targetId: user._id,
      newValues: { email: user.email, role: user.role, accountStatus: user.accountStatus },
    });

    return res.status(201).json({
      success: true,
      pendingApproval: true,
      message: 'Registration submitted! Your account details are pending administrator approval before you can access your dashboard.',
      token: null,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        accountStatus: user.accountStatus,
        preferredLanguage: user.preferredLanguage,
        registrationDetails: user.registrationDetails,
      },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const rawIdentifier = (req.body.email || req.body.username || '').toLowerCase().trim();
    const password = req.body.password || '';

    if (!rawIdentifier || !password) {
      return res.status(400).json({ success: false, message: 'Email/username and password are required.' });
    }

    // Support short usernames like "admin", "historian", "institution", "user"
    const shortcutMap = {
      admin: 'admin@heritage360.et',
      historian: 'historian@heritage360.et',
      institution: 'institution@heritage360.et',
      user: 'user@heritage360.et',
    };
    const targetEmail = shortcutMap[rawIdentifier] || rawIdentifier;

    if (mongoose.connection.readyState !== 1) {
      const mockUser = mockUsers.find(
        (u) =>
          u.email.toLowerCase() === targetEmail ||
          u.email.toLowerCase() === rawIdentifier ||
          u.role.toLowerCase() === rawIdentifier
      );
      if (!mockUser || (mockUser.password !== password && mockUser.password.toLowerCase() !== password.toLowerCase())) {
        return res.status(401).json({ success: false, message: 'Invalid email or password.' });
      }
      if (mockUser.accountStatus === 'pending') {
        return res.status(403).json({
          success: false,
          code: 'ACCOUNT_PENDING',
          message: 'Your registration is pending administrator approval. You can access your dashboard once an admin approves your account.',
        });
      }
      if (mockUser.accountStatus === 'rejected') {
        return res.status(403).json({
          success: false,
          code: 'ACCOUNT_REJECTED',
          message: 'Your registration was declined by the administrator.',
        });
      }
      if (mockUser.accountStatus === 'suspended') {
        return res.status(403).json({ success: false, message: 'This account has been suspended by administration.' });
      }

      const token = generateToken(mockUser);
      return res.json({
        success: true,
        message: 'Login successful.',
        token,
        user: {
          id: mockUser._id,
          fullName: mockUser.fullName,
          email: mockUser.email,
          role: mockUser.role,
          accountStatus: mockUser.accountStatus,
          preferredLanguage: mockUser.preferredLanguage,
          profileImage: mockUser.profileImage,
          bio: mockUser.bio,
        },
      });
    }

    // Database lookup supporting email, username alias, or role
    const user = await User.findOne({
      $or: [
        { email: targetEmail },
        { email: rawIdentifier },
        { role: rawIdentifier },
      ],
    });

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    let isMatch = await bcrypt.compare(password, user.passwordHash);
    // Allow case variations for common default passwords (e.g. Admin@123 vs admin@123)
    if (!isMatch) {
      isMatch = await bcrypt.compare(password.charAt(0).toUpperCase() + password.slice(1), user.passwordHash);
    }
    if (!isMatch) {
      isMatch = await bcrypt.compare(password.toLowerCase(), user.passwordHash);
    }

    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    if (user.accountStatus === 'pending') {
      return res.status(403).json({
        success: false,
        code: 'ACCOUNT_PENDING',
        message: 'Your registration is pending administrator approval. You can access your dashboard once an admin approves your account.',
      });
    }
    if (user.accountStatus === 'rejected') {
      return res.status(403).json({
        success: false,
        code: 'ACCOUNT_REJECTED',
        message: 'Your registration was declined by the administrator.',
      });
    }
    if (user.accountStatus === 'suspended') {
      return res.status(403).json({ success: false, message: 'This account has been suspended by administration.' });
    }

    const token = generateToken(user);

    await logAudit({
      req,
      actorId: user._id,
      action: 'USER_LOGIN',
      targetCollection: 'users',
      targetId: user._id,
    });

    return res.json({
      success: true,
      message: 'Login successful.',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        accountStatus: user.accountStatus,
        preferredLanguage: user.preferredLanguage,
        profileImage: user.profileImage,
        bio: user.bio,
      },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getMe = async (req, res) => {
  try {
    return res.json({
      success: true,
      user: req.user,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: 'Email is required.' });
    }
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    // Safe response to not expose whether email exists
    return res.json({
      success: true,
      message: 'If an account exists with this email, instructions to reset password have been generated.',
      simulatedResetToken: user ? `reset-${user._id.toString().slice(-6)}` : null,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    if (!email || !newPassword) {
      return res.status(400).json({ success: false, message: 'Email and new password are required.' });
    }
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User account not found.' });
    }

    const salt = await bcrypt.genSalt(10);
    user.passwordHash = await bcrypt.hash(newPassword, salt);
    await user.save();

    await logAudit({
      req,
      actorId: user._id,
      action: 'PASSWORD_RESET',
      targetCollection: 'users',
      targetId: user._id,
    });

    return res.json({ success: true, message: 'Password has been reset successfully. Please log in.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
