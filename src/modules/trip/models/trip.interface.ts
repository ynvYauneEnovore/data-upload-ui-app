export interface Trip {
  id: string;
  origin: string;
  destination: string;
  departure_time: Date;
  arrival_time: Date;
  driver_id: string;
  vehicle_id: string;
  status: "scheduled" | "in_progress" | "completed" | "cancelled";
  created_at: Date;
  updated_at: Date;
  distance?: number;
  estimated_duration?: number;
  actual_duration?: number;
  notes?: string;
  passengers?: number;
}
