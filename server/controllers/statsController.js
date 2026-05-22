import { prisma } from '../config/db.js';

export const getStats = async (req, res, next) => {
  try {
    const [inquiryCount, userCount, recentInquiriesRaw, newInquiries] = await Promise.all([
      prisma.inquiry.count(),
      prisma.user.count(),
      prisma.inquiry.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        select: { id: true, fullName: true, email: true, status: true, createdAt: true },
      }),
      prisma.inquiry.count({ where: { status: 'new' } }),
    ]);

    const recentInquiries = recentInquiriesRaw.map((row) => ({
      _id: row.id,
      fullName: row.fullName,
      email: row.email,
      status: row.status,
      createdAt: row.createdAt,
    }));

    res.json({
      success: true,
      data: {
        totalInquiries: inquiryCount,
        newInquiries,
        totalUsers: userCount,
        revenue: 284750,
        revenueGrowth: 12.5,
        
        ordersGrowth: 8.3,
        customers: 3291,
        customersGrowth: 15.2,
        conversionRate: 3.24,
        conversionGrowth: -2.1,
        recentInquiries,
        chartData: [
          { month: 'Jan', revenue: 42000, orders: 240 },
          { month: 'Feb', revenue: 38000, orders: 198 },
          { month: 'Mar', revenue: 51000, orders: 310 },
          { month: 'Apr', revenue: 47000, orders: 278 },
          { month: 'May', revenue: 62000, orders: 390 },
          { month: 'Jun', revenue: 58000, orders: 356 },
          { month: 'Jul', revenue: 71000, orders: 420 },
        ],
      },
    });
  } catch (error) {
    next(error);
  }
};
