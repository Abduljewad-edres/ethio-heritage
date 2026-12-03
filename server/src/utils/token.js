import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'heritage360_fallback_secret_key_ethiopia_2026';
const JWT_EXPIRE = process.env.JWT_EXPIRE || '7d';

export const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRE }
  );
};

export const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};

