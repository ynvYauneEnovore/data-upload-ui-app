import axios from "axios";
import { Rate } from "../models/rate.interface";

const rateApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL_RATE,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const getRates = async (
  page: number = 1,
  limit: number = 10,
  search: string = ""
): Promise<{ data: Rate[]; total: number }> => {
  try {
    const response = await rateApi.get("/api/v1/rates", {
      params: {
        page,
        limit,
        search,
      },
    });

    const { rates, total } = response.data.data;
    return { data: rates, total };
  } catch (error) {
    console.error("Error al obtener tarifas:", error);
    throw error;
  }
};

export const getRateById = async (id: string): Promise<Rate> => {
  try {
    const response = await rateApi.get(`/api/v1/rates/${id}`);
    return response.data.data;
  } catch (error) {
    console.error("Error al obtener tarifa:", error);
    throw error;
  }
};

export const createRate = async (rateData: Omit<Rate, "id">): Promise<Rate> => {
  try {
    const response = await rateApi.post("/api/v1/rates", rateData);
    return response.data.data;
  } catch (error) {
    console.error("Error al crear tarifa:", error);
    throw error;
  }
};

export const updateRate = async (
  id: string,
  rateData: Partial<Rate>
): Promise<Rate> => {
  try {
    const response = await rateApi.put(`/api/v1/rates/${id}`, rateData);
    return response.data.data;
  } catch (error) {
    console.error("Error al actualizar tarifa:", error);
    throw error;
  }
};

export const deleteRate = async (id: string): Promise<void> => {
  try {
    await rateApi.delete(`/api/v1/rates/${id}`);
  } catch (error) {
    console.error("Error al eliminar tarifa:", error);
    throw error;
  }
};
