import axios from "axios";
import { Trip } from "../models/trip.interface";

const tripApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL_TRIP,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const getTrips = async (
  page: number = 1,
  limit: number = 10,
  search: string = "",
  filters: Record<string, any> = {}
): Promise<{ data: Trip[]; total: number }> => {
  try {
    const response = await tripApi.get("/api/v1/trips", {
      params: {
        page,
        limit,
        search,
        ...filters,
      },
    });

    const { trips, total } = response.data.data;
    return { data: trips, total };
  } catch (error) {
    console.error("Error al obtener viajes:", error);
    throw error;
  }
};

export const getTripById = async (id: string): Promise<Trip> => {
  try {
    const response = await tripApi.get(`/api/v1/trips/${id}`);
    return response.data.data;
  } catch (error) {
    console.error("Error al obtener viaje:", error);
    throw error;
  }
};

export const createTrip = async (
  tripData: Omit<Trip, "id" | "created_at">
): Promise<Trip> => {
  try {
    const response = await tripApi.post("/api/v1/trips", tripData);
    return response.data.data;
  } catch (error) {
    console.error("Error al crear viaje:", error);
    throw error;
  }
};

export const updateTrip = async (
  id: string,
  tripData: Partial<Trip>
): Promise<Trip> => {
  try {
    const response = await tripApi.patch(`/api/v1/trips/${id}`, tripData);
    return response.data.data;
  } catch (error) {
    console.error("Error al actualizar viaje:", error);
    throw error;
  }
};

export const deleteTrip = async (id: string): Promise<void> => {
  try {
    await tripApi.delete(`/api/v1/trips/${id}`);
  } catch (error) {
    console.error("Error al eliminar viaje:", error);
    throw error;
  }
};

export const changeTripStatus = async (
  id: string,
  status: string
): Promise<Trip> => {
  try {
    const response = await tripApi.patch(`/api/v1/trips/${id}/status`, {
      status,
    });
    return response.data.data;
  } catch (error) {
    console.error("Error al cambiar estado del viaje:", error);
    throw error;
  }
};

export const getTripsByDriver = async (
  driverId: string,
  page: number = 1,
  limit: number = 10
): Promise<{ data: Trip[]; total: number }> => {
  try {
    const response = await tripApi.get(`/api/v1/trips/driver/${driverId}`, {
      params: {
        page,
        limit,
      },
    });
    const { trips, total } = response.data.data;
    return { data: trips, total };
  } catch (error) {
    console.error("Error al obtener viajes por conductor:", error);
    throw error;
  }
};

export const getTripsByVehicle = async (
  vehicleId: string,
  page: number = 1,
  limit: number = 10
): Promise<{ data: Trip[]; total: number }> => {
  try {
    const response = await tripApi.get(`/api/v1/trips/vehicle/${vehicleId}`, {
      params: {
        page,
        limit,
      },
    });
    const { trips, total } = response.data.data;
    return { data: trips, total };
  } catch (error) {
    console.error("Error al obtener viajes por vehículo:", error);
    throw error;
  }
};
