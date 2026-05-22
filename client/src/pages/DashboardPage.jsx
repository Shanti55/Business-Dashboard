import { useCallback } from 'react'; // ← Yeh add karo
import { motion } from 'framer-motion';
import { DollarSign, ShoppingCart, Users, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStats } from '../hooks/useStats';
import { useProducts } from '../hooks/useProducts';
import StatCard from '../components/dashboard/StatCard';
import RevenueChart from '../components/dashboard/RevenueChart';
import OrdersChart from '../components/dashboard/OrdersChart';
import ProductsTable from '../components/dashboard/ProductsTable';
import UsersPreview from '../components/dashboard/UsersPreview';
import { CardSkeleton } from '../components/ui/Skeleton';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

export default function DashboardPage() {
  const { user } = useAuth();
  const { stats, loading: statsLoading } = useStats();
  const products = useProducts(8);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  // ✅ Yeh add karo — skip reset + search
  const handleSearchChange = useCallback((value) => {
    products.setSkip(0);   // page 1 pe wapas jao
    products.setSearch(value); // search karo
  }, [products.setSearch, products.setSkip]);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">

      {/* Greeting */}
      <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
        <h1 className="text-2xl font-bold text-white lg:text-3xl">
          {greeting}, <span className="gradient-text">{user?.name?.split(' ')[0]}</span>
        </h1>
        <p className="mt-1 text-zinc-500">Here&apos;s what&apos;s happening with your business today.</p>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statsLoading ? (
          Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)
        ) : (
          <>
            <StatCard title="Total Revenue" value={stats?.revenue} growth={stats?.revenueGrowth} icon={DollarSign} isCurrency index={0} />
            <StatCard title="Orders" value={stats?.orders} growth={stats?.ordersGrowth} icon={ShoppingCart} index={1} />
            <StatCard title="Customers" value={stats?.customers} growth={stats?.customersGrowth} icon={Users} index={2} />
            <StatCard title="Conversion Rate" value={stats?.conversionRate} growth={stats?.conversionGrowth} icon={TrendingUp} index={3} />
          </>
        )}
      </div>

      {/* Charts */}
      <motion.div
        variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
        className="grid gap-6 lg:grid-cols-3"
      >
        {statsLoading ? (
          <>
            <CardSkeleton className="col-span-full lg:col-span-2 h-72" />
            <CardSkeleton className="h-72" />
            <CardSkeleton className="h-72" />
          </>
        ) : (
          <>
            <RevenueChart data={stats?.chartData ?? []} />
            <OrdersChart data={stats?.chartData ?? []} />
            <UsersPreview />
          </>
        )}
      </motion.div>

      {/* Products Table */}
      <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
        <ProductsTable
          products={products.products}
          loading={products.loading}
          error={products.error}
          search={products.search}
          onSearchChange={handleSearchChange}  
          total={products.total}
          skip={products.skip}
          limit={products.limit}
          onPageChange={products.setSkip}
        />
      </motion.div>

    </motion.div>
  );
}