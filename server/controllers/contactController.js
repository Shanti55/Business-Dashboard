import { prisma } from '../config/db.js';

export const createInquiry = async (req, res, next) => {
  try {
    const { fullName, email, phone, message } = req.body;

    if (!fullName || !email || !phone || !message) {
      res.status(400);
      throw new Error('All fields are required');
    }

    const inquiry = await prisma.inquiry.create({
      data: { fullName, email, phone, message },
    });

    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully',
      data: inquiry,
    });
  } catch (error) {
    next(error);
  }
};
