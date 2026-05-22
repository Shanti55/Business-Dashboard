import '../config/loadEnv.js';
import bcrypt from 'bcryptjs';
import { prisma } from '../config/db.js';

const seedUsers = async () => {
  try {
    await prisma.$connect();
    console.log('Connected to database (SQLite)');

    await prisma.user.deleteMany({
      where: { email: { in: ['admin@dashboard.com', 'demo@dashboard.com'] } },
    });

    const [hashAdmin, hashDemo] = await Promise.all([
      bcrypt.hash('Admin@123', 12),
      bcrypt.hash('Demo@123', 12),
    ]);

    await prisma.user.createMany({
      data: [
        {
          name: 'Admin User',
          email: 'admin@dashboard.com',
          password: hashAdmin,
          role: 'admin',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
        },
        {
          name: 'Demo User',
          email: 'demo@dashboard.com',
          password: hashDemo,
          role: 'user',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=demo',
        },
      ],
    });

    console.log('Seed users created:');
    console.log('  admin@dashboard.com / Admin@123');
    console.log('  demo@dashboard.com / Demo@123');
    await prisma.$disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    await prisma.$disconnect().catch(() => {});
    process.exit(1);
  }
};

seedUsers();
