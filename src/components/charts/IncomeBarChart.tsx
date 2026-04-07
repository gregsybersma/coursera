import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Property } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import styles from './charts.module.css';

interface Props {
  properties: Property[];
}

const STATUS_COLORS: Record<string, string> = {
  occupied: '#16a34a',
  partial: '#d97706',
  vacant: '#dc2626',
};

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className={styles.tooltip}>
      <div className={styles.tooltipLabel}>{label}</div>
      <div className={styles.tooltipRow}>
        <span>Monthly Rent:</span>
        <strong>{formatCurrency(payload[0].value)}</strong>
      </div>
    </div>
  );
}

export function IncomeBarChart({ properties }: Props) {
  const data = properties.map((p) => ({
    name: p.name.length > 18 ? p.name.slice(0, 16) + '…' : p.name,
    monthlyRent: p.monthlyRent,
    potential: p.potentialRent,
    status: p.status,
  }));

  return (
    <div className={styles.chartCard}>
      <h3 className={styles.chartTitle}>Income by Property</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 8, right: 16, left: 16, bottom: 48 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: '#64748b' }}
            axisLine={false}
            tickLine={false}
            angle={-30}
            textAnchor="end"
            interval={0}
          />
          <YAxis
            tickFormatter={(v: number) => `$${(v / 1000).toFixed(1)}k`}
            tick={{ fontSize: 12, fill: '#64748b' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f1f5f9' }} />
          <Bar dataKey="monthlyRent" name="Monthly Rent" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={index} fill={STATUS_COLORS[entry.status]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className={styles.legend}>
        {Object.entries(STATUS_COLORS).map(([status, color]) => (
          <span key={status} className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: color }} />
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        ))}
      </div>
    </div>
  );
}
