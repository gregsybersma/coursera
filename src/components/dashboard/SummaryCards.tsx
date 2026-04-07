import { Property } from '../../types';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import styles from './SummaryCards.module.css';

interface Props {
  properties: Property[];
}

interface CardProps {
  label: string;
  value: string;
  sub?: string;
  color?: 'blue' | 'green' | 'amber' | 'default';
  icon: string;
}

function Card({ label, value, sub, color = 'default', icon }: CardProps) {
  return (
    <div className={`${styles.card} ${styles[color]}`}>
      <div className={styles.cardTop}>
        <span className={styles.icon}>{icon}</span>
        <span className={styles.label}>{label}</span>
      </div>
      <div className={styles.value}>{value}</div>
      {sub && <div className={styles.sub}>{sub}</div>}
    </div>
  );
}

export function SummaryCards({ properties }: Props) {
  const monthlyIncome = properties.reduce((sum, p) => sum + p.monthlyRent, 0);
  const annualIncome = monthlyIncome * 12;
  const potentialMonthly = properties.reduce((sum, p) => sum + p.potentialRent, 0);
  const totalUnits = properties.reduce((sum, p) => sum + p.units, 0);
  const occupiedUnits = properties.reduce((sum, p) => sum + p.occupiedUnits, 0);
  const occupancyRate = totalUnits > 0 ? (occupiedUnits / totalUnits) * 100 : 0;
  const vacancy = potentialMonthly - monthlyIncome;

  return (
    <div className={styles.grid}>
      <Card
        icon="💰"
        label="Monthly Income"
        value={formatCurrency(monthlyIncome)}
        sub={`of ${formatCurrency(potentialMonthly)} potential`}
        color="blue"
      />
      <Card
        icon="📈"
        label="Annual Income"
        value={formatCurrency(annualIncome)}
        sub="projected at current rate"
        color="green"
      />
      <Card
        icon="🏠"
        label="Occupancy Rate"
        value={formatPercent(occupancyRate)}
        sub={`${occupiedUnits} of ${totalUnits} units occupied`}
        color={occupancyRate >= 90 ? 'green' : occupancyRate >= 70 ? 'amber' : 'default'}
      />
      <Card
        icon="⚠️"
        label="Vacancy Loss"
        value={formatCurrency(vacancy)}
        sub="per month unrealized"
        color={vacancy > 0 ? 'amber' : 'green'}
      />
    </div>
  );
}
