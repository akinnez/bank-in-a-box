import { apiClient } from "@/lib/api-client";


export async function getUser() {
  const res = await apiClient.get(`/users/accounts/profiles`);
  return res.data;
}

export async function createTransactionPin(pin: { pin: string }) {
  const res = await apiClient.post(`/users/accounts/profiles/pin`, pin);
  return res.data;
}

export async function verifyTransactionPin(pin: { pin: string }) {
  const res = await apiClient.post(`/users/accounts/profiles/verify-pin`, pin);
  return res.data;
}
export async function updatePassword(payload: { currentPassword: string; newPassword: string }) {
  const res = await apiClient.patch(`/users/accounts/profiles/update-password`, payload);
  return res.data;
}
export async function updatePin(payload: { currentPin: string; newPin: string }) {
  const res = await apiClient.patch(`/users/accounts/profiles/pin`, payload);
  return res.data;
}
export async function uploadImage(image: { imageFile: string }) {
  const res = await apiClient.patch(`/users/accounts/profiles/upload-image`, image);
  return res.data;
}

export async function removeUser(password: {password:string}) {
  const res = await apiClient.delete(`/users/accounts/profiles`, { data: password });
  return res.data;
}
