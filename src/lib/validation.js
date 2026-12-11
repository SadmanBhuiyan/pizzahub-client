export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());

export const validatePassword = (password) => {
  const value = String(password || "");
  if (value.length < 6) return "Password must be at least 6 characters";
  if (!/[A-Z]/.test(value)) return "Password needs one uppercase letter";
  if (!/[a-z]/.test(value)) return "Password needs one lowercase letter";
  return null;
};

export const requireFields = (fields) => {
  for (const [label, value] of Object.entries(fields)) {
    if (value === undefined || value === null || String(value).trim() === "") {
      return `${label} is required`;
    }
  }
  return null;
};

export const isValidUrl = (value) => {
  if (!value) return true;
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
};
