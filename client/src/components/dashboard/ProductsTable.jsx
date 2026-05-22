import { motion } from 'framer-motion';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import Badge from '../ui/Badge';
import { Skeleton, TableRowSkeleton } from '../ui/Skeleton';
import { formatCurrency } from '../../utils/formatters';

export default function ProductsTable({
  products,
  loading,
  error,
  search,
  onSearchChange,
  total,
  skip,
  limit,
  onPageChange,
}) {
  const page = Math.floor(skip / limit) + 1;
  const totalPages = Math.ceil(total / limit);

  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-white/5 p-6 sm:flex-row sm:items-center sm:justify-between">
       
      </div>

      {error && (
        <div className="p-6 text-center text-red-400">{error}</div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/5 text-zinc-500">
              <th className="px-6 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Stock</th>
              <th className="px-4 py-3 font-medium">Rating</th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} cols={5} />)
              : products.map((product, i) => (
                  <motion.tr
                    key={product.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-white/5 transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.thumbnail}
                          alt={product.title}
                          className="h-10 w-10 rounded-lg object-cover bg-white/5"
                        />
                        <span className="font-medium text-zinc-200 line-clamp-1 max-w-[200px]">
                          {product.title}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant="info">{product.category}</Badge>
                    </td>
                    <td className="px-4 py-4 text-zinc-300">{formatCurrency(product.price)}</td>
                    <td className="px-4 py-4">
                      <Badge variant={product.stock > 50 ? 'success' : product.stock > 10 ? 'warning' : 'danger'}>
                        {product.stock}
                      </Badge>
                    </td>
                    <td className="px-4 py-4 text-zinc-400">{product.rating?.toFixed(1)} ★</td>
                  </motion.tr>
                ))}
          </tbody>
        </table>
      </div>

      {!loading && !error && (
        <div className="flex items-center justify-between border-t border-white/5 px-6 py-4">
          <p className="text-sm text-zinc-500">
            Showing {skip + 1}–{Math.min(skip + limit, total)} of {total}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onPageChange(Math.max(0, skip - limit))}
              disabled={skip === 0}
              className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-white/5 hover:text-white disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-sm text-zinc-400">
              {page} / {totalPages}
            </span>
            <button
              onClick={() => onPageChange(skip + limit)}
              disabled={skip + limit >= total}
              className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-white/5 hover:text-white disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
