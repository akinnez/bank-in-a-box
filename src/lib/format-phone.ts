export const formatPhoneNumber = (phone: string): string => {
  // Remove any non-numeric characters first to be safe
  const cleanPhone = phone.replace(/\D/g, '');

  if (cleanPhone.startsWith('0')) {
    return `+234${cleanPhone.slice(1)}`;
  }
  
  return `+234${cleanPhone}`;
};