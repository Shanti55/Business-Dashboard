import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../ui/Card';

export default function OrdersChart({ data = [] }) {
  return (
    <Card hover={false}>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white">Orders</h3>
        <p className="text-sm text-zinc-500">Monthly order volume</p>
      </div>
      <div className="h-72" style={{ minHeight: '288px' }}>
      <ResponsiveContainer width="100%" height={288}>
          <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="month" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{ 
                background: 'rgba(18,18,26,0.95)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
              }}
              labelStyle={{ color: '#fff' }}
            />
            <Bar dataKey="orders" fill="#ea580c" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
