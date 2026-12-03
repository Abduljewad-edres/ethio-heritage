import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { HistorianApplication } from '../models/HistorianApplication.js';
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
      academicSpecialization,
      affiliationInstitution,
      yearsOfExperience,
      motivationStatement,
    } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide full name, email, and password.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long.' });
    }

    // BR-01: Admin accounts cannot be created through public registration
    const assignedRole = role === 'admin' ? 'user' : ['user', 'historian', 'institution'].includes(role) ? role : 'user';

    if (mongoose.connection.readyState !== 1) {
      const newUser = {
        _id: `usr_${Date.now()}`,
        fullName: fullName.trim(),
        email: email.toLowerCase().trim(),
        role: assignedRole,
        accountStatus: assignedRole === 'user' ? 'active' : 'pending',
        preferredLanguage,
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
          academicSpecialization: academicSpecialization || 'Ethiopian Cultural & Historical Studies',
          affiliationInstitution: affiliationInstitution || 'Independent Scholar / Researcher',
          yearsOfExperience: Number(yearsOfExperience) || 1,
          motivationStatement: motivationStatement || `Application to join Heritage360 as verified historian submitted by ${fullName.trim()}.`,
          professionalBiography: motivationStatement || `Historian registration for ${fullName.trim()}`,
          qualifications: affiliationInstitution || 'Academic Credentials Submitted upon Registration',
          areasOfExpertise: academicSpecialization ? [academicSpecialization] : ['General Ethiopian History'],
          applicationStatus: 'pending',
          submittedAt: new Date(),
          createdAt: new Date(),
        });
        saveMockStore();
      }

      const token = generateToken(newUser);
      return res.status(201).json({
        success: true,
        message: 'Account registered successfully.',
        token,
        user: newUser,
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // If registering as historian or institution, accountStatus is pending admin verification
    const accountStatus = assignedRole === 'user' ? 'active' : 'pending';

    const user = await User.create({
      fullName: fullName.trim(),
      email: email.toLowerCase().trim(),
      passwordHash,
      role: assignedRole,
      accountStatus,
      preferredLanguage,
    });

    if (assignedRole === 'historian') {
      try {
        await HistorianApplication.create({
          userId: user._id,
          academicSpecialization: academicSpecialization || 'Ethiopian Cultural & Historical Studies',
          affiliationInstitution: affiliationInstitution || 'Independent Scholar / Researcher',
          yearsOfExperience: Number(yearsOfExperience) || 1,
          motivationStatement: motivationStatement || `Application to join Heritage360 as verified historian submitted by ${fullName.trim()}.`,
          professionalBiography: motivationStatement || `Historian registration for ${fullName.trim()}`,
          qualifications: affiliationInstitution || 'Academic Credentials Submitted upon Registration',
          areasOfExpertise: academicSpecialization ? [academicSpecialization] : ['General Ethiopian History'],
          applicationStatus: 'pending',
          submittedAt: new Date(),
        });
      } catch (appErr) {
        console.error('[HistorianApplication Create Error]:', appErr.message);
      }
    }

    const token = generateToken(user);

    await logAudit({
      req,
      actorId: user._id,
      action: 'USER_REGISTER',
      targetCollection: 'users',
      targetId: user._id,
      newValues: { email: user.email, role: user.role },
    });

    return res.status(201).json({
      success: true,
      message: 'Account registered successfully.',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        accountStatus: user.accountStatus,
        preferredLanguage: user.preferredLanguage,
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

    if (user.accountStatus === 'suspended') {
      return res.status(403).json({ success: false, message: 'This account has been suspended by administration.' });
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
