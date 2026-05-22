import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fetchUsers } from '../../services/dummyjson';
import Card from '../ui/Card';
import { Skeleton } from '../ui/Skeleton';

export default function UsersPreview() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsers(6)
      .then((data) => setUsers(data.users || []))
      .catch(() => setError('Failed to load users'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Card hover={false}>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white">Team Members</h3>
        <p className="text-sm text-zinc-500">From DummyJSON API</p>
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <div className="space-y-3">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="h-2 w-32" />
                </div>
              </div>
            ))
          : users.map((user, i) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-white/[0.03]"
              >
                <img
                  src={user.image}
                  alt={`${user.firstName} ${user.lastName}`}
                  className="h-10 w-10 rounded-full object-cover bg-white/5"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-zinc-200">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="truncate text-xs text-zinc-500">{user.email}</p>
                </div>
                <span className="text-xs text-zinc-600">{user.company?.name?.slice(0, 12)}</span>
              </motion.div>
            ))}
      </div>
    </Card>
  );
}
