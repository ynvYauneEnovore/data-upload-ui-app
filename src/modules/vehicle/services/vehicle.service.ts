import axios from "axios";
import { Vehicle } from "../models/vehicle.interface";

const vehicleApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL_VEHICLE,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const getVehicles = async (
  page: number = 1,
  limit: number = 10,
  search: string = ""
): Promise<{ data: Vehicle[]; total: number }> => {
  try {
    const response = await vehicleApi.get("/api/v1/vehicles", {
      params: {
        page,
        limit,
        search,
      },
    });

    const { vehicles, total } = response.data.data;
    return { data: vehicles, total };
  } catch (error) {
    console.error("Error al obtener vehículos:", error);
    throw error;
  }
};

export const getVehicleById = async (id: string): Promise<Vehicle> => {
  try {
    const response = await vehicleApi.get(`/api/v1/vehicles/${id}`);
    return response.data.data;
  } catch (error) {
    console.error("Error al obtener vehículo:", error);
    throw error;
  }
};

export const createVehicle = async (
  vehicleData: Omit<Vehicle, "id" | "created_at">
): Promise<Vehicle> => {
  try {
    const response = await vehicleApi.post("/api/v1/vehicles", vehicleData);
    return response.data.data;
  } catch (error) {
    console.error("Error al crear vehículo:", error);
    throw error;
  }
};

export const updateVehicle = async (
  id: string,
  vehicleData: Partial<Vehicle>
): Promise<Vehicle> => {
  try {
    const response = await vehicleApi.put(
      `/api/v1/vehicles/${id}`,
      vehicleData
    );
    return response.data.data;
  } catch (error) {
    console.error("Error al actualizar vehículo:", error);
    throw error;
  }
};

export const deleteVehicle = async (id: string): Promise<void> => {
  try {
    await vehicleApi.delete(`/api/v1/vehicles/${id}`);
  } catch (error) {
    console.error("Error al eliminar vehículo:", error);
    throw error;
  }
};

export const changeVehicleStatus = async (
  id: string,
  active: boolean
): Promise<Vehicle> => {
  try {
    const response = await vehicleApi.patch(`/api/v1/vehicles/${id}/status`, {
      active,
    });
    return response.data.data;
  } catch (error) {
    console.error("Error al cambiar estado del vehículo:", error);
    throw error;
  }
};
