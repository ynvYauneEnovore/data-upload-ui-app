import axios from "axios";
import { ICustomer } from "../models/customer.interface";

const customerApi = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL_CUSTOMER || import.meta.env.VITE_API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const getCustomers = async (
  page: number = 1,
  limit: number = 10,
  search: string = ""
): Promise<{ data: ICustomer[]; total: number }> => {
  try {
    const response = await customerApi.get("/api/v1/customers", {
      params: {
        page,
        limit,
        search,
      },
    });

    const { customers, total } = response.data.data;
    return { data: customers, total };
  } catch (error) {
    console.error("Error al obtener clientes:", error);
    throw error;
  }
};

export const getCustomerById = async (id: string): Promise<ICustomer> => {
  try {
    const response = await customerApi.get(`/api/v1/customers/${id}`);
    return response.data.data;
  } catch (error) {
    console.error("Error al obtener cliente:", error);
    throw error;
  }
};

export const createCustomer = async (
  customerData: Omit<ICustomer, "id">
): Promise<ICustomer> => {
  try {
    const response = await customerApi.post("/api/v1/customers", customerData);
    return response.data.data;
  } catch (error) {
    console.error("Error al crear cliente:", error);
    throw error;
  }
};

export const updateCustomer = async (
  id: string,
  customerData: Partial<ICustomer>
): Promise<ICustomer> => {
  try {
    const response = await customerApi.put(
      `/api/v1/customers/${id}`,
      customerData
    );
    return response.data.data;
  } catch (error) {
    console.error("Error al actualizar cliente:", error);
    throw error;
  }
};

export const deleteCustomer = async (id: string): Promise<void> => {
  try {
    await customerApi.delete(`/api/v1/customers/${id}`);
  } catch (error) {
    console.error("Error al eliminar cliente:", error);
    throw error;
  }
};

// Función adicional para buscar clientes por rating
export const getCustomersByRating = async (
  ratingId: string
): Promise<ICustomer[]> => {
  try {
    const response = await customerApi.get(
      `/api/v1/customers/rating/${ratingId}`
    );
    return response.data.data;
  } catch (error) {
    console.error("Error al obtener clientes por rating:", error);
    throw error;
  }
};
