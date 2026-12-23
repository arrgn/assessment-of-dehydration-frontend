import { isAxiosError } from "axios";
import { isMockOnly } from "../modules/mockMode";
import { Api, type RequestParams } from "./Api";

export const signsApi = new Api({
  baseURL: "",
  adapter: "fetch",
  timeout: 8000,
}).api;

/** Fetch-adapter позволяет не отправлять cookie в гостевом режиме, даже на том же origin. */
export function publicSignRequest(
  isAuthenticated: boolean,
  signal: AbortSignal,
): RequestParams {
  return { signal, withCredentials: isAuthenticated };
}

export async function readPublicSign<T>(
  isAuthenticated: boolean,
  request: () => Promise<T>,
  mock: () => Promise<T>,
): Promise<T> {
  if (isMockOnly()) return mock();

  try {
    return await request();
  } catch (error) {
    if (
      !isAuthenticated &&
      isAxiosError(error) &&
      error.code !== "ERR_CANCELED"
    ) {
      const response = error.response;
      // Недоступная цель прокси может дать 502 или пустой ответ 500.
      if (
        !response ||
        (response.status === 500 && !response.data) ||
        [502, 503, 504].includes(response.status)
      ) {
        return mock();
      }
    }
    throw error;
  }
}

export function apiErrorMessage(error: unknown): string {
  if (isAxiosError<{ message?: string | string[] }>(error)) {
    const message = error.response?.data?.message;
    if (Array.isArray(message) && message.length) return message.join(". ");
    if (typeof message === "string" && message) return message;
    if (!error.response) return "Не удалось связаться с сервером";
  }
  return "Не удалось выполнить запрос";
}
