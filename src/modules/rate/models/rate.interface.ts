export interface Rate {
  id: string;
  service_type: string;
  base_rate: number;
  cost_per_km: number;
  validity_from: Date;
  validity_until: Date;
}
