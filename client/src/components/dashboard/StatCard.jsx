import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import Card from '../ui/Card';
import { formatCurrency, formatNumber, formatPercent } from '../../utils/formatters';

export default function StatCard({ title, value, growth, icon: Icon, isCurrency = false, index = 0 }) {
  const positive = growth >= 0;
  const formatted = isCurrency ? formatCurrency(value) : formatNumber(value);

  return (
    <Card>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-zinc-500">{title}</p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-white">{formatted}</p>
            <div className={`mt-2 flex items-center gap-1 text-xs font-medium ${positive ? 'text-emerald-400' : 'text-red-400'}`}>
              {positive ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
              {formatPercent(growth)} vs last month
            </div>
          </div>
          {Icon && (
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
              <Icon className="h-5 w-5" />
            </div>
          )}
        </div>
      </motion.div>
    </Card>
  );
}
