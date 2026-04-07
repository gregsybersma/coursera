export type OccupancyStatus = 'occupied' | 'vacant' | 'partial';

export type PropertyType = 'single-family' | 'multi-family' | 'condo' | 'commercial';

export interface Tenant {
  name: string;
  email: string;
  leaseStart: string;
  leaseEnd: string;
}

export interface Property {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  type: PropertyType;
  units: number;
  occupiedUnits: number;
  monthlyRent: number;
  potentialRent: number;
  status: OccupancyStatus;
  tenant: Tenant | null;
}

export interface MonthlySnapshot {
  month: string;
  income: number;
  potential: number;
}
