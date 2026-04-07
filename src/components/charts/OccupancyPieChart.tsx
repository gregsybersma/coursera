import { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { Property } from '../../types';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import styles from './charts.module.css';

interface Props {
  properties: Property[];
}

const COLORS = {
  Occupied: '#16a34a',
  Partial: '#d97706',
  Vacant: '#dc2626',
};

function CustomTooltip({ active, payload }: { active?: boolean; payload?: { name: string; value: number }[] }) {
  if (!active || !payload?.length) return null;
  return (
    <div className={styles.tooltip}>
      <div className={styles.tooltipRow}>
        <span>{payload[0].name}:</span>
        <strong>{payload[0].value}</strong>
      </div>
    </div>
  );
}

export function OccupancyPieChart({ properties }: Props) {
  const [mode, setMode] = useState<'units' | 'rent'>('units');

  const byUnits = [
    { name: 'Occupied', value: properties.filter((p) => p.status === 'occupied').reduce((s, p) => s + p.occupiedUnits, 0) },
    { name: 'Partial', value: properties.filter((p) => p.status === 'partial').reduce((s, p) => s + p.occupiedUnits, 0) },
    { name: 'Vacant', value: properties.reduce((s, p) => s + (p.units - p.occupiedUnits), 0) },
  ].filter((d) => d.value > 0);

  const byRent = [
    { name: 'Occupied', value: properties.filter((p) => p.status === 'occupied').reduce((s, p) => s + p.monthlyRent, 0) },
    { name: 'Partial', value: properties.filter((p) => p.status === 'partial').reduce((s, p) => s + p.monthlyRent, 0) },
    { name: 'Vacant', value: properties.reduce((s, p) => s + (p.potentialRent - p.monthlyRent), 0) },
  ].filter((d) => d.value > 0);

  const data = mode === 'units' ? byUnits : byRent;
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className={styles.chartCard}>
      <div className={styles.chartTitleRow}>
        <h3 className={styles.chartTitle}>Occupancy Breakdown</h3>
        <div className={styles.toggle}>
          <button
            className={mode === 'units' ? styles.activeToggle : styles.inactiveToggle}
            onClick={() => setMode('units')}
          >
            Units
          </button>
          <button
            className={mode === 'rent' ? styles.activeToggle : styles.inactiveToggle}
            onClick={() => setMode('rent')}
          >
            Rent
          </button>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={COLORS[entry.name as keyof typeof COLORS]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      <div className={styles.pieStats}>
        {data.map((entry) => (
          <div key={entry.name} className={styles.pieStat}>
            <span className={styles.legendDot} style={{ background: COLORS[entry.name as keyof typeof COLORS] }} />
            <span className={styles.pieStatLabel}>{entry.name}</span>
            <span className={styles.pieStatValue}>
              {mode === 'rent' ? formatCurrency(entry.value) : entry.value}
            </span>
            <span className={styles.pieStatPct}>{formatPercent((entry.value / total) * 100)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
