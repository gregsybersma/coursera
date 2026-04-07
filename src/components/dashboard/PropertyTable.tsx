import { useState } from 'react';
import { Property } from '../../types';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { OccupancyBadge } from './OccupancyBadge';
import styles from './PropertyTable.module.css';

interface Props {
  properties: Property[];
}

const TYPE_LABELS: Record<Property['type'], string> = {
  'single-family': 'Single Family',
  'multi-family': 'Multi Family',
  condo: 'Condo',
  commercial: 'Commercial',
};

export function PropertyTable({ properties }: Props) {
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = properties.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.address.toLowerCase().includes(search.toLowerCase()) ||
      p.city.toLowerCase().includes(search.toLowerCase()),
  );

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <h2 className={styles.title}>Properties</h2>
        <input
          className={styles.search}
          type="text"
          placeholder="Search properties..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Property</th>
              <th>Type</th>
              <th>Units</th>
              <th>Monthly Rent</th>
              <th>Annual Rent</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className={styles.empty}>
                  No properties match your search.
                </td>
              </tr>
            )}
            {filtered.map((p) => (
              <>
                <tr
                  key={p.id}
                  className={`${styles.row} ${expandedId === p.id ? styles.expanded : ''}`}
                  onClick={() => toggleExpand(p.id)}
                >
                  <td>
                    <div className={styles.propertyName}>{p.name}</div>
                    <div className={styles.propertyAddress}>
                      {p.address}, {p.city}, {p.state}
                    </div>
                  </td>
                  <td>{TYPE_LABELS[p.type]}</td>
                  <td>
                    {p.occupiedUnits}/{p.units}
                  </td>
                  <td className={styles.rent}>
                    {p.monthlyRent > 0 ? formatCurrency(p.monthlyRent) : <span className={styles.noIncome}>—</span>}
                  </td>
                  <td className={styles.rent}>
                    {p.monthlyRent > 0 ? formatCurrency(p.monthlyRent * 12) : <span className={styles.noIncome}>—</span>}
                  </td>
                  <td>
                    <OccupancyBadge status={p.status} />
                  </td>
                  <td className={styles.chevron}>{expandedId === p.id ? '▲' : '▼'}</td>
                </tr>
                {expandedId === p.id && (
                  <tr key={`${p.id}-detail`} className={styles.detailRow}>
                    <td colSpan={7}>
                      <div className={styles.detail}>
                        {p.tenant ? (
                          <div className={styles.detailGrid}>
                            <div>
                              <span className={styles.detailLabel}>Tenant</span>
                              <span>{p.tenant.name}</span>
                            </div>
                            <div>
                              <span className={styles.detailLabel}>Email</span>
                              <span>{p.tenant.email}</span>
                            </div>
                            <div>
                              <span className={styles.detailLabel}>Lease Start</span>
                              <span>{formatDate(p.tenant.leaseStart)}</span>
                            </div>
                            <div>
                              <span className={styles.detailLabel}>Lease End</span>
                              <span>{formatDate(p.tenant.leaseEnd)}</span>
                            </div>
                            <div>
                              <span className={styles.detailLabel}>Potential Rent</span>
                              <span>{formatCurrency(p.potentialRent)}/mo</span>
                            </div>
                          </div>
                        ) : (
                          <div className={styles.detailGrid}>
                            <div>
                              <span className={styles.detailLabel}>Potential Rent</span>
                              <span>{formatCurrency(p.potentialRent)}/mo</span>
                            </div>
                            <div>
                              <span className={styles.detailLabel}>Monthly Loss</span>
                              <span className={styles.loss}>
                                {formatCurrency(p.potentialRent - p.monthlyRent)}
                              </span>
                            </div>
                            {p.status === 'partial' && (
                              <div>
                                <span className={styles.detailLabel}>Vacant Units</span>
                                <span>{p.units - p.occupiedUnits}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
