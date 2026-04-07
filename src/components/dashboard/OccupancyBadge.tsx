import { OccupancyStatus } from '../../types';
import styles from './OccupancyBadge.module.css';

interface Props {
  status: OccupancyStatus;
}

const LABELS: Record<OccupancyStatus, string> = {
  occupied: 'Occupied',
  vacant: 'Vacant',
  partial: 'Partial',
};

export function OccupancyBadge({ status }: Props) {
  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      {LABELS[status]}
    </span>
  );
}
