import mongoose from 'mongoose';
import { verifyToken } from '../utils/token.js';
import { User } from '../models/User.js';
import { mockUsers } from '../utils/mockStore.js';

export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Authentication required. No token provided.' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    if (mongoose.connection.readyState !== 1) {
      let mockUser = mockUsers.find((u) => u._id === decoded.id || u.email === decoded.email);
      if (!mockUser) {
        mockUser = {
          _id: decoded.id,
          email: decoded.email,
          role: decoded.role || 'admin',
          fullName: decoded.fullName || 'Authorized User',
          accountStatus: 'active',
        };
      }
      if (mockUser.accountStatus !== 'active') {
        return res.status(403).json({
          success: false,
          message:
            mockUser.accountStatus === 'pending'
              ? 'Your account is pending administrator approval.'
              : 'Your account is not active. Please contact administration.',
        });
      }
      req.user = mockUser;
      return next();
    }

    let user = null;
    if (mongoose.Types.ObjectId.isValid(decoded.id)) {
      user = await User.findById(decoded.id).select('-passwordHash');
    }
    if (!user && decoded.email) {
      user = await User.findOne({ email: decoded.email }).select('-passwordHash');
    }
    if (!user) {
      // Fallback check in mockUsers
      const mockUser = mockUsers.find((u) => u._id === decoded.id || u.email === decoded.email);
      if (mockUser) {
        if (mockUser.accountStatus !== 'active') {
          return res.status(403).json({
            success: false,
            message:
              mockUser.accountStatus === 'pending'
                ? 'Your account is pending administrator approval.'
                : 'Your account is not active.',
          });
        }
        req.user = mockUser;
        return next();
      }
      return res.status(401).json({ success: false, message: 'User account not found.' });
    }

    if (user.accountStatus === 'pending') {
      return res.status(403).json({ success: false, message: 'Your account is pending administrator approval.' });
    }
    if (user.accountStatus === 'rejected') {
      return res.status(403).json({ success: false, message: 'Your registration request was declined by administration.' });
    }
    if (user.accountStatus === 'suspended') {
      return res.status(403).json({ success: false, message: 'Your account has been suspended. Please contact support.' });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid or expired session token.' });
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Forbidden: Access restricted to roles: [${roles.join(', ')}]`,
      });
    }
    next();
  };
};

export const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const decoded = verifyToken(token);

      if (mongoose.connection.readyState !== 1) {
        let mockUser = mockUsers.find((u) => u._id === decoded.id || u.email === decoded.email);
        if (!mockUser) {
          mockUser = {
            _id: decoded.id,
            email: decoded.email,
            role: decoded.role || 'user',
            fullName: decoded.fullName || 'User',
            accountStatus: 'active',
          };
        }
        req.user = mockUser;
        return next();
      }

      let user = null;
      if (mongoose.Types.ObjectId.isValid(decoded.id)) {
        user = await User.findById(decoded.id).select('-passwordHash');
      }
      if (!user && decoded.email) {
        user = await User.findOne({ email: decoded.email }).select('-passwordHash');
      }
      if (!user) {
        user = mockUsers.find((u) => u._id === decoded.id || u.email === decoded.email);
      }
      if (user && user.accountStatus === 'active') {
        req.user = user;
      }
    }
  } catch {
    // Ignore invalid optional tokens
  }
  next();
};

export const authenticateJWT = authenticate;
export const authorizeRoles = authorize;
