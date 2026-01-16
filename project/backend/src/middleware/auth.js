import { verifyToken } from '../utils/jwt.js';
import createError from 'http-errors';

export const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw createError(401, 'No token provided');
    }

    const token = authHeader.substring(7);
    const decoded = verifyToken(token);

    if (!decoded) {
      throw createError(401, 'Invalid or expired token');
    }

    req.user = decoded;
    next();
  } catch (error) {
    next(error);
  }
};
