import axios from "axios";
import { CreateUserDto } from "../auth/types";

const userApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL_USER,
  headers: { "Content-Type": "application/json" },
});

export async function createUser(data: CreateUserDto) {
  const res = await userApi.post("/api/v1/users", data);
  return res.data;
}
