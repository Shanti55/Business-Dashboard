import { useCallback } from "react";
import { motion } from "framer-motion";
import { useProducts } from "../hooks/useProducts";
import ProductsTable from "../components/dashboard/ProductsTable";

const PRODUCTS_LIMIT = 12;

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  },
};

export default function ProductsPage() {
  const {
    products,
    loading,
    error,
    search,
    setSearch,
    total,
    skip,
    setSkip,
  } = useProducts(PRODUCTS_LIMIT);

  const handleSearchChange = useCallback(
    (value) => {
      setSkip(0);
      setSearch(value);
    },
    [setSearch, setSkip]
  );

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-white">Products</h1>
        <p className="mt-1 text-zinc-500">
          Browse and search the product catalog
        </p>
      </div>

      <ProductsTable
        products={products}
        loading={loading}
        error={error}
        search={search}
        onSearchChange={handleSearchChange}
        total={total}
        skip={skip}
        limit={PRODUCTS_LIMIT}
        onPageChange={setSkip}
      />
    </motion.div>
  );
}