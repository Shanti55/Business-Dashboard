import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { prisma } from '../config/db.js';

export const login = async (req, res, next) => {
  try {
    const { email, password, rememberMe } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error('Email and password are required');
    }

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    const valid = user && (await bcrypt.compare(password, user.password));
    if (!valid) {
      res.status(401);
      throw new Error('Invalid email or password');
    }

    const expiresIn = rememberMe ? '30d' : process.env.JWT_EXPIRES_IN || '7d';
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn });

    res.json({
      success: true,
      data: {
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};
