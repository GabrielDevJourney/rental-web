export type Tier = "DAILY" | "SPORT" | "TRACK" | "EXCLUSIVE";
export type VehicleStatus = "AVAILABLE" | "RENTED" | "MAINTENANCE";
export type RentalStatus = "ACTIVE" | "COMPLETED" | "CANCELLED";
export type TransactionType = "DEPOSIT" | "RENTAL_DEBIT" | "REFUND";
export type UserRole = "USER" | "MANAGER" | "ADMIN";
export type AccountStatus = "ACTIVE" | "SUSPENDED";

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  variant: string;
  tier: Tier;
  year: number;
  engine: string;
  power: number;
  topSpeed: number;
  accel: number;
  torque: number;
  gearbox: string;
  seats: number;
  fuel: string;
  credits: number;
  eur: number;
  status: VehicleStatus;
  img: string | null;
  loc: string;
  blurb: string;
  desc: string;
  highlights: [string, string][];
}

export interface Rental {
  id: string;
  carId: string;
  status: RentalStatus;
  start: string;
  end: string;
  days: number;
  credits: number;
  eur: number;
  loc: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  title: string;
  amount: number;
  date: string;
  time: string;
  carId?: string;
}

export interface Account {
  name: string;
  email: string;
  role: UserRole;
  status: AccountStatus;
  since: string;
}

export interface User {
  name: string;
  first: string;
  last: string;
  email: string;
  age: number;
  phone: string;
  since: string;
  initials: string;
}

export interface Testimonial {
  name: string;
  loc: string;
  rating: number;
  quote: string;
}

export interface Step {
  icon: string;
  title: string;
  desc: string;
}

export interface Feature {
  icon: string;
  title: string;
  desc: string;
}

export interface Stat {
  value: string;
  label: string;
}
