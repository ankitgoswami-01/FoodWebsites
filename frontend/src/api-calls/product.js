
import { axiosApiInstance } from "../helper";


export const createProduct = async (productData) => {
  try {
    const response = await axiosApiInstance.post(
      "/api/products/create",
      productData
    );
    return response.data;
  } catch (error) {
    console.error("Create product error:", error);
    throw error;
  }
};

export const deleteProduct = async (id) => {
  try {
    const response = await axiosApiInstance.delete(
      `/api/products/${id}`
    );
    return response.data;
  } catch (error) {
    console.error("Delete product error:", error);
    throw error;
  }
};


export const toggleProductStatus = async (id, isActive) => {
  try {
    const response = await axiosApiInstance.put(
      `/api/products/status/${id}`,
      { isActive }
    );
    return response.data;
  } catch (error) {
    console.error("Status update error:", error);
    throw error;
  }
};



export const updateProduct = async (id, productData) => {
  try {
    const response = await axiosApiInstance.put(
      `/api/products/${id}`,
      productData
    );
    return response.data;
  } catch (error) {
    console.error("Update product error:", error);
    throw error;
  }
};
