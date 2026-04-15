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

/**
 * Student API Functions
 */

export const getRecords = async (userId) => {
  try {
    const response = await api.get("/records", { 
      params: { userId } 
    });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const createRecord = async (data) => {
  try {
    const response = await api.post("/records", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const getSPI = async (userId) => {
  try {
    const response = await api.get("/spi", { 
      params: { userId } 
    });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

/**
 * Admin API Functions
 */

export const getAdminRecords = async () => {
  try {
    const response = await api.get("/admin/records");
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const updateRecordStatus = async (id, statusData) => {
  try {
    const response = await api.patch(`/admin/records/${id}`, statusData);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export default api;
