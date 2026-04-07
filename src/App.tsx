import { Header } from './components/layout/Header';
import { SummaryCards } from './components/dashboard/SummaryCards';
import { PropertyTable } from './components/dashboard/PropertyTable';
import { IncomeLineChart } from './components/charts/IncomeLineChart';
import { IncomeBarChart } from './components/charts/IncomeBarChart';
import { OccupancyPieChart } from './components/charts/OccupancyPieChart';
import { PROPERTIES, MONTHLY_INCOME } from './data/properties';
import styles from './App.module.css';

export default function App() {
  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.main}>
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Rental Income Dashboard</h1>
          <p className={styles.pageSubtitle}>Portfolio overview · {PROPERTIES.length} properties</p>
        </div>

        <section className={styles.section}>
          <SummaryCards properties={PROPERTIES} />
        </section>

        <section className={styles.section}>
          <div className={styles.chartsGrid}>
            <div className={styles.chartWide}>
              <IncomeLineChart data={MONTHLY_INCOME} />
            </div>
            <div className={styles.chartNarrow}>
              <OccupancyPieChart properties={PROPERTIES} />
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <IncomeBarChart properties={PROPERTIES} />
        </section>

        <section className={styles.section}>
          <PropertyTable properties={PROPERTIES} />
        </section>
      </main>
    </div>
  );
}
