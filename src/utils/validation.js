export const validateName = (name) => {
  if (!name || name.trim().length < 3) return 'Nama minimal 3 karakter';
  return null;
};

export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return 'Email wajib diisi';
  if (!regex.test(email)) return 'Format email tidak valid';
  return null;
};

export const validatePassword = (password) => {
  if (!password) return 'Password wajib diisi';
  if (password.length < 6) return 'Password minimal 6 karakter';
  return null;
};