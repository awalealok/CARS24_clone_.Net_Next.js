// Use environment variable for flexibility, fallback to localhost for development
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5132";

export const signup = async (
  email: string,
  password: string,
  userData: { fullName: string; phone: string }
) => {
  const response = await fetch(`${BASE_URL}/api/UserAuth/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password, ...userData }),
  });
  if (!response.ok) {
    throw new Error("Failed to sign up");
  }
  return response.json();
};

export const login = async (email: string, password: string) => {
  const response = await fetch(`${BASE_URL}/api/UserAuth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) {
    throw new Error("Failed to login");
  }
  return response.json();
};

export const getUserById = async (userId: string) => {
  const response = await fetch(`${BASE_URL}/api/UserAuth/${userId}`);
  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }
  return response.json();
};