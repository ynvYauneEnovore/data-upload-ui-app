import { DriverState } from "./state.enum";

export interface IDriver {
  id?: string;
  first_name: string;
  last_name: string;
  ci: string;
  blood_tipe: string;
  cellphone: string;
  address: string;
  photo: string;
  license_category: string;
  birthday: string;
  state: DriverState;
  real_time_locations_id: string;
  rating_id: string;
  created_at?: string;
  updated_at?: string;
}
