import axios from "./axios";
import { Credentials, RegisterData, User, LoginResponse } from "../auth/types";

export async function login(data: Credentials): Promise<User> {
  const { data: res } = await axios.post<LoginResponse>("/api/v1/login", data);
  return res.user;
}

export async function register(data: RegisterData): Promise<User> {
  const res = await axios.post<User>("", data, {
    withCredentials: true,
  });
  return res.data;
}

export async function me(): Promise<User> {
  const res = await axios.get<User>("/api/v1/verify");
  return res.data;
}

export async function logout(): Promise<void> {
  await axios.post("/api/v1/logout");
}
