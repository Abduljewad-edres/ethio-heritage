import { User } from '../models/User.js';
import { logAudit } from '../utils/auditLogger.js';
import { Notification } from '../models/Notification.js';

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-passwordHash');
    return res.json({ success: true, user });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { fullName, preferredLanguage, bio, profileImage } = req.body;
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
    const { role, status, search, page = 1, limit = 20 } = req.query;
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

    const targetUser = await User.findById(id);
    if (!targetUser) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const previousStatus = targetUser.accountStatus;
    targetUser.accountStatus = status;
    await targetUser.save();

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
      title: 'Account Status Updated',
      message: `Your account status has been changed to: ${status}.`,
      notificationType: 'status_change',
    });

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

    const targetUser = await User.findById(id);
    if (!targetUser) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const previousRole = targetUser.role;
    targetUser.role = role;
    await targetUser.save();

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
      message: `Your Heritage360 role has been upgraded to ${role}.`,
      notificationType: 'account_verified',
    });

    return res.json({ success: true, message: `User role updated to ${role}.`, user: targetUser });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

