import axios from "axios";
import { User } from "../models/user.interface";

const userApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL_USER,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const getUsers = async (
  page: number = 1,
  limit: number = 10,
  search: string = ""
): Promise<{ data: User[]; total: number }> => {
  try {
    const response = await userApi.get("/api/v1/users", {
      params: {
        page,
        limit,
        search,
      },
    });

    const { users, total } = response.data.data;
    return { data: users, total };
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    throw error;
  }
};

export const getUserById = async (id: string): Promise<User> => {
  try {
    const response = await userApi.get(`/api/v1/users/${id}`);
    return response.data.data;
  } catch (error) {
    console.error("Error al obtener usuario:", error);
    throw error;
  }
};

export const createUser = async (
  userData: Omit<User, "id" | "created_at">
): Promise<User> => {
  try {
    const response = await userApi.post("/api/v1/users", userData);
    return response.data.data;
  } catch (error) {
    console.error("Error al crear usuario:", error);
    throw error;
  }
};

export const updateUser = async (
  id: string,
  userData: Partial<User>
): Promise<User> => {
  try {
    const response = await userApi.patch(`/api/v1/users/${id}`, userData);
    return response.data.data;
  } catch (error) {
    console.error("Error al actualizar usuario:", error);
    throw error;
  }
};

export const deleteUser = async (id: string): Promise<void> => {
  try {
    await userApi.delete(`/api/v1/users/${id}`);
  } catch (error) {
    console.error("Error al eliminar usuario:", error);
    throw error;
  }
};

export const changeUserStatus = async (
  id: string,
  active: boolean
): Promise<User> => {
  try {
    const response = await userApi.patch(`/api/v1/users/${id}/status`, {
      active,
    });
    return response.data.data;
  } catch (error) {
    console.error("Error al cambiar estado del usuario:", error);
    throw error;
  }
};

export const resetUserPassword = async (id: string): Promise<void> => {
  try {
    await userApi.post(`/api/v1/users/${id}/reset-password`);
  } catch (error) {
    console.error("Error al resetear contraseña:", error);
    throw error;
  }
};
