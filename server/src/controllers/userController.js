import mongoose from 'mongoose';
import { User } from '../models/User.js';
import { HistorianApplication } from '../models/HistorianApplication.js';
import { Institution } from '../models/Institution.js';
import { logAudit } from '../utils/auditLogger.js';
import { Notification } from '../models/Notification.js';
import { mockUsers, mockHistorianApplications, saveMockStore } from '../utils/mockStore.js';

export const getProfile = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ success: true, user: req.user });
    }
    const user = await User.findById(req.user._id).select('-passwordHash');
    return res.json({ success: true, user });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { fullName, preferredLanguage, bio, profileImage } = req.body;

    if (mongoose.connection.readyState !== 1) {
      const idx = mockUsers.findIndex((u) => u._id === req.user._id || u.email === req.user.email);
      if (idx === -1) {
        return res.status(404).json({ success: false, message: 'User not found.' });
      }
      if (fullName) mockUsers[idx].fullName = fullName.trim();
      if (preferredLanguage) mockUsers[idx].preferredLanguage = preferredLanguage;
      if (bio !== undefined) mockUsers[idx].bio = bio;
      if (profileImage !== undefined) mockUsers[idx].profileImage = profileImage;
      saveMockStore();
      const { password, ...safeUser } = mockUsers[idx];
      return res.json({
        success: true,
        message: 'Profile updated successfully.',
        user: { id: safeUser._id, ...safeUser },
      });
    }

    const user = await User.findById(req.user._id);

    if (fullName) user.fullName = fullName.trim();
    if (preferredLanguage) user.preferredLanguage = preferredLanguage;
    if (bio !== undefined) user.bio = bio;
    if (profileImage !== undefined) user.profileImage = profileImage;

    await user.save();

    return res.json({
      success: true,
      message: 'Profile updated successfully.',
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        accountStatus: user.accountStatus,
        preferredLanguage: user.preferredLanguage,
        bio: user.bio,
        profileImage: user.profileImage,
      },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getAdminUsers = async (req, res) => {
  try {
    const { role, status, search, page = 1, limit = 100 } = req.query;

    if (mongoose.connection.readyState !== 1) {
      let filtered = mockUsers.map(({ password, ...safe }) => safe);
      if (role) filtered = filtered.filter((u) => u.role === role);
      if (status) filtered = filtered.filter((u) => u.accountStatus === status);
      if (search) {
        const s = search.toLowerCase();
        filtered = filtered.filter(
          (u) => u.fullName?.toLowerCase().includes(s) || u.email?.toLowerCase().includes(s)
        );
      }
      filtered.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      return res.json({
        success: true,
        users: filtered,
        pagination: { total: filtered.length, page: 1, pages: 1 },
      });
    }

    const query = {};
    if (role) query.role = role;
    if (status) query.accountStatus = status;
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const users = await User.find(query)
      .select('-passwordHash')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await User.countDocuments(query);

    return res.json({
      success: true,
      users,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['active', 'pending', 'suspended', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' });
    }

    if (mongoose.connection.readyState !== 1) {
      const target = mockUsers.find((u) => u._id === id);
      if (!target) {
        return res.status(404).json({ success: false, message: 'User not found.' });
      }
      target.accountStatus = status;

      // Sync linked historian application if present
      const linkedApp = mockHistorianApplications.find((a) => (a.userId?._id || a.userId) === id);
      if (linkedApp) {
        linkedApp.applicationStatus = status === 'active' ? 'approved' : status === 'rejected' ? 'rejected' : 'pending';
        if (linkedApp.userId && typeof linkedApp.userId === 'object') {
          linkedApp.userId.accountStatus = status;
        }
      }
      saveMockStore();
      const { password, ...safe } = target;
      return res.json({ success: true, message: `Account status updated to ${status}.`, user: safe });
    }

    const targetUser = await User.findById(id);
    if (!targetUser) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const previousStatus = targetUser.accountStatus;
    targetUser.accountStatus = status;
    await targetUser.save();

    // Keep linked HistorianApplication and Institution verification in sync
    if (targetUser.role === 'historian') {
      try {
        const appStatus = status === 'active' ? 'approved' : status === 'rejected' ? 'rejected' : 'pending';
        await HistorianApplication.updateMany(
          { userId: targetUser._id },
          {
            applicationStatus: appStatus,
            reviewedBy: req.user._id,
            reviewedAt: new Date(),
          }
        );
      } catch (_) {}
    }

    if (targetUser.role === 'institution') {
      try {
        const instStatus = status === 'active' ? 'verified' : status === 'rejected' ? 'rejected' : 'pending';
        await Institution.updateMany(
          { representativeUserId: targetUser._id },
          {
            verificationStatus: instStatus,
            verifiedBy: req.user._id,
            verifiedAt: new Date(),
          }
        );
      } catch (_) {}
    }

    try {
      await logAudit({
        req,
        actorId: req.user._id,
        action: 'ACCOUNT_STATUS_CHANGE',
        targetCollection: 'users',
        targetId: targetUser._id,
        previousValues: { status: previousStatus },
        newValues: { status },
      });

      await Notification.create({
        recipientId: targetUser._id,
        title: status === 'active' ? 'Registration Approved!' : 'Account Status Updated',
        message:
          status === 'active'
            ? 'Your Heritage360 account has been approved by an administrator. You can now sign in and access your dashboard.'
            : `Your account status has been changed to: ${status}.`,
        notificationType: status === 'active' ? 'account_verified' : 'status_change',
      });
    } catch (_) {}

    return res.json({ success: true, message: `Account status updated to ${status}.`, user: targetUser });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!['user', 'historian', 'institution', 'admin'].includes(role)) {
      return res.status(400).json({ success: false, message: 'Invalid role.' });
    }

    if (mongoose.connection.readyState !== 1) {
      const target = mockUsers.find((u) => u._id === id);
      if (!target) {
        return res.status(404).json({ success: false, message: 'User not found.' });
      }
      target.role = role;
      saveMockStore();
      const { password, ...safe } = target;
      return res.json({ success: true, message: `User role updated to ${role}.`, user: safe });
    }

    const targetUser = await User.findById(id);
    if (!targetUser) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const previousRole = targetUser.role;
    targetUser.role = role;
    await targetUser.save();

    try {
      await logAudit({
        req,
        actorId: req.user._id,
        action: 'ROLE_CHANGE',
        targetCollection: 'users',
        targetId: targetUser._id,
        previousValues: { role: previousRole },
        newValues: { role },
      });

      await Notification.create({
        recipientId: targetUser._id,
        title: 'Account Role Updated',
        message: `Your Heritage360 role has been updated to ${role}.`,
        notificationType: 'account_verified',
      });
    } catch (_) {}

    return res.json({ success: true, message: `User role updated to ${role}.`, user: targetUser });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

