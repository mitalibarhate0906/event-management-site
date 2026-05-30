import jwt from 'jsonwebtoken';
import connectDB from '../lib/db';
import User from '../models/User';

const JWT_SECRET = process.env.JWT_SECRET;

/**
 * Verifies JWT token from Authorization Header
 * returns user object (excluding password) or null
 */
export async function verifyToken(req) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null;
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      return null;
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    if (!decoded || !decoded.id) {
      return null;
    }

    await connectDB();
    const user = await User.findById(decoded.id).select('-password');
    return user;
  } catch (error) {
    console.error('Auth Verification Error:', error);
    return null;
  }
}

/**
 * Checks if requester has active Admin role
 * returns user object or false
 */
export async function isAdmin(req) {
  const user = await verifyToken(req);
  if (!user || user.role !== 'admin') {
    return false;
  }
  return user;
}
