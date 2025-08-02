
import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { ObjectId } from 'mongodb';
import { getDb } from './db/mongodb';
import config from './config';

// Extend Express Request interface with user
export interface AuthenticatedRequest extends Request {
  user: {
    userId: string;
    phoneNumber: string;
  };
}

// Middleware to authenticate requests
export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Unauthorized: No token provided' });
    }
    
    const token = authHeader.split(' ')[1];
    
    // Verify the token
    const decoded = jwt.verify(token, config.jwtSecret) as { userId: string; phoneNumber: string };
    
    // Assign the user data to the request object
    const authReq = req as AuthenticatedRequest;
    authReq.user = decoded;
    
    // Continue to the next middleware or route handler
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Unauthorized: Invalid token' });
    }
    
    console.error('Authentication error:', error);
    return res.status(500).json({ message: 'Internal server error during authentication' });
  }
};

// Function to get user by ID
export const getUserById = async (userId: string) => {
  try {
    const db = await getDb();
    const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });
    
    if (!user) {
      return null;
    }
    
    return {
      id: user._id.toString(),
      phoneNumber: user.phoneNumber,
      name: user.name,
      profileImage: user.profileImage,
      lastActive: user.lastActive
    };
  } catch (error) {
    console.error('Error getting user by ID:', error);
    throw error;
  }
};
