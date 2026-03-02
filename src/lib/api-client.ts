import axios from "axios";
// import { createMessage, encrypt } from "openpgp";
import { handleApiError } from "@/lib/api-error-handler";
// import { fetchSecurityKey } from './fetchSecurityKey';

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL || "https://api.example.com",
  headers: {
    "Content-Type": "application/json",
    "x-client-platform": "web",
  },
});

apiClient.interceptors.request.use(async (config) => {
  const token = localStorage.getItem("token");
  // const keys = await fetchSecurityKey();

  if (token) {
    config.headers.Authorization = `Bearer ${JSON.parse(token)}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  async (response) => {
    return response;
  },
  async (error) => await handleApiError(apiClient, error),
);
