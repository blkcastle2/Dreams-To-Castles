export interface ModuleItem {
  num: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  bullets: string[];
}

export interface BenefitItem {
  num: string;
  title: string;
  subtitle?: string;
  description: string;
  bullets?: string[];
  value: number | string;
  isBonus?: boolean;
}

export interface TicketData {
  id: string;
  name: string;
  email: string;
  profession: string;
  purchasedAt: string;
  ticketNumber: string;
}

export interface TimezoneData {
  city: string;
  country: string;
  time: string;
  date: string;
  offsetLabel: string;
}
