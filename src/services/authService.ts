import { apiClient } from "@/lib/api-client";
import { LoginCred, LoginResponse } from "@/types/auth";

export async function createUser(user: any) {
  const res = await apiClient.post(`/users/auth/signup`, user);
  return res.data;
}
export async function loginUser(
  user: LoginCred,
): Promise<DataResponse<LoginResponse>> {
  const res = user.email ? await apiClient.post(`/users/auth/login`, user) : await apiClient.post(`/users/auth/login-phone`, user)
  return res.data;
}
export async function verifyEmail(code: {
  code: string;
}): Promise<DataResponse<any>> {
  const res = await apiClient.post(`/users/auth/verify-email`, code);
  return res.data;
}
export async function initiateVerifyEmail(email: {
  email: string;
}): Promise<DataResponse<any>> {
  const res = await apiClient.post(`/users/auth/initiate-email-verification`, email);
  return res.data;
}
export async function verifyPhoneNumber(phone:{phone:string}){
   const res = await apiClient.post(`/users/auth/verify-phone`, phone)
   return res.data
}
export async function passwordResetInit(email: {
  email: string;
}): Promise<DataResponse<any>> {
  const res = await apiClient.post(`/users/auth/password-reset-request`, email);
  return res.data;
}
export async function passwordReset(email: {
  email: string;
}): Promise<DataResponse<any>> {
  const res = await apiClient.patch(`/users/auth/update-password`, email);
  return res.data;
}
export async function verifyPassword(password: {
  password: string;
}): Promise<Response> {
  const res = await apiClient.post(`/users/auth/verify-password`, password);
  return res.data;
}
export async function createPasscode(payload: {
  password: string;
  passcode: string;
}): Promise<DataResponse<any>> {
  const res = await apiClient.post(`/users/auth/passcode`, payload);
  return res.data;
}

export async function updatePasscode(payload: {
  oldPasscode: string;
  newPasscode: string;
}): Promise<Response> {
  const res = await apiClient.patch(`/users/auth/passcode`, payload);
  return res.data;
}
export async function TogglePasscode(
  toggleType: toggleType,
): Promise<DataResponse<any>> {
  const res = await apiClient.post(`/users/auth/toggle-passcode`, toggleType);
  return res.data;
}
export async function LoginPasscode(payload: {
  email: string;
  passcode: string;
}): Promise<DataResponse<any>> {
  const res = await apiClient.post(`/users/auth/login-passcode`, payload);
  return res.data;
}

export async function logOutUser(deviceId: {
  deviceId: string;
}): Promise<Response> {
  const res = await apiClient.post(`/users/auth/logout`, deviceId);
  return res.data;
}
export async function RefreshToken(device: {
  deviceName: string;
  deviceModel: string;
}): Promise<DataResponse<any>> {
  const res = await apiClient.post(`/users/auth/refresh`, device, {
    headers: {
      "x-client-platform": "web",
    },
  });
  return res.data;
}
