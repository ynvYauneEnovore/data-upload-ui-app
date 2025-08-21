import axios from "axios";
import { IDriver } from "../models/driver.interface";
import { DriverState } from "../models/state.enum";

const driverApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL_VEHICLE || import.meta.env.VITE_API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const getDrivers = async (
  page: number = 1,
  limit: number = 10,
  search: string = ""
): Promise<{ data: IDriver[]; total: number }> => {
  try {
    const response = await driverApi.get("/api/v1/drivers", {
      params: { page, limit, search },
    });

    const { drivers, total } = response.data.data;
    return { data: drivers, total };
  } catch (error) {
    console.error("Error fetching drivers:", error);
    throw error;
  }
};

export const getDriverById = async (id: string): Promise<IDriver> => {
  try {
    const response = await driverApi.get(`/api/v1/drivers/${id}`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching driver by ID:", error);
    throw error;
  }
};

export const createDriver = async (
  driverData: Omit<IDriver, "state"> & { state?: DriverState }
): Promise<IDriver> => {
  try {
    const response = await driverApi.post("/api/v1/drivers", driverData);
    return response.data.data;
  } catch (error) {
    console.error("Error creating driver:", error);
    throw error;
  }
};

export const updateDriver = async (
  id: string,
  driverData: Partial<IDriver>
): Promise<IDriver> => {
  try {
    const response = await driverApi.put(`/api/v1/drivers/${id}`, driverData);
    return response.data.data;
  } catch (error) {
    console.error("Error updating driver:", error);
    throw error;
  }
};

export const deleteDriver = async (id: string): Promise<void> => {
  try {
    await driverApi.delete(`/api/v1/drivers/${id}`);
  } catch (error) {
    console.error("Error deleting driver:", error);
    throw error;
  }
};

// Additional helpers
export const getDriversByState = async (
  state: DriverState
): Promise<IDriver[]> => {
  try {
    const response = await driverApi.get(`/api/v1/drivers/state/${state}`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching drivers by state:", error);
    throw error;
  }
};

export const getDriversByRating = async (
  ratingId: string
): Promise<IDriver[]> => {
  try {
    const response = await driverApi.get(`/api/v1/drivers/rating/${ratingId}`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching drivers by rating:", error);
    throw error;
  }
};
