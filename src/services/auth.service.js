import api from "../lib/axios";

export const loginRequest = async (data) => {
  try {
    const response = await api.post(
      "/auth/login",
      data
    );

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        error: "Login failed",
      }
    );
  }
};

export const registerRequest = async (data) => {
  try {
    const response = await api.post(
      "/auth/register",
      data
    );

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        error: "Register failed",
      }
    );
  }
};