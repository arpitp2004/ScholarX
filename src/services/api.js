import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
});

const handleApiError = (error) => {
  if (axios.isAxiosError(error)) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Request failed. Please try again.";

    const apiError = new Error(message);
    apiError.status = error.response?.status;
    apiError.data = error.response?.data;
    throw apiError;
  }

  throw new Error("Unexpected error occurred. Please try again.");
};

export const loginUser = async (credentials) => {
  try {
    const response = await api.post("/auth/login", credentials);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const signupUser = async (payload) => {
  try {
    const response = await api.post("/auth/signup", payload);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const getRecords = async (params = {}) => {
  try {
    const response = await api.get("/records", { params });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const createRecord = async (payload) => {
  try {
    const response = await api.post("/records", payload, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const getSPI = async (params = {}) => {
  try {
    const response = await api.get("/spi", { params });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const getAdminRecords = async () => {
  try {
    const response = await api.get("/admin/records");
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const updateRecordStatus = async (id, data) => {
  try {
    const response = await api.patch(`/admin/records/${id}`, data);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export default api;
