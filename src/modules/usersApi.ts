import axios from "axios";
import type { User } from "../store/authSlice";

const usersApi = axios.create({ baseURL: "/api/users", timeout: 8000 });

export async function login(credentials: { login: string; password: string }) {
  const { data } = await usersApi.post<User>("/login", credentials);
  return data;
}

export async function logout() {
  await usersApi.post("/logout", undefined, {
    validateStatus: (status) => status === 200 || status === 401,
  });
}
