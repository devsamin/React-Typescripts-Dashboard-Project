export interface StatsCardProps {
  title: string;
  value: string;
  trend: number;
  icon: React.ReactNode;
  trendLabel?: string;
}

export interface Order {
  id: string;
  product: string;
  variants: number;
  category: string;
  price: string;
  status: "Delivered" | "Pending" | "Canceled";
  image: string;
}

export interface CustomerData {
  country: string;
  flag: string;
  customers: number;
  percentage: number;
}
