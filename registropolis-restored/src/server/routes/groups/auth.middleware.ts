
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import config from '../../config';

// Extend Request interface to include user
export interface AuthenticatedRequest extends Request {
  user: {
    userId: string;
    phoneNumber?: string;
  };
}

// Auth middleware
export const authenticateToken = async (
  req: Request, 
  res: Response, 
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authorization header missing or invalid' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, config.jwtSecret) as { userId: string; id?: string; phoneNumber?: string };
    
    // Cast req to AuthenticatedRequest
    const authReq = req as AuthenticatedRequest;
    
    // Handle both formats (userId and id)
    authReq.user = {
      userId: decoded.userId || decoded.id || '',
      phoneNumber: decoded.phoneNumber
    };
    
    if (!authReq.user.userId) {
      throw new Error('Invalid token format');
    }
    
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Invalid token' });
  }
};
