"use server"
import { getUserToken } from "@/lib/tokenutils";
import axios from "axios";

const BASE_URL = "https://ecommerce.routemisr.com/api/v1";

// Configure axios with default timeout
const axiosInstance = axios.create({
    timeout: 15000, // 15 seconds timeout
    baseURL: BASE_URL,
});

async function getAuthHeaders() {
    const token = await getUserToken();
    return token ? { token: token as string } : null;
}

export async function getUserCart() {
    try {
        const headers = await getAuthHeaders();
        if (!headers) {
            return {
                data: [],
                status: 401,
                message: 'Authentication required',
            };
        }
        const response = await axiosInstance.get(`/cart`, { headers });
        return {
            data: response.data,
            status: response.status,
            message: response.data.message,
        };
  } catch (error) {
        console.error('Error fetching user cart:', error);
        return {
            data: [],
            status: 500,
            message: axios.isAxiosError(error) && error.code === 'ECONNABORTED' 
                ? "Request timeout - please try again"
                : "There is Error API",
        };
    }
}

export async function addProductToCart(productId: string) {
    try {
        const headers = await getAuthHeaders();
        if (!headers) {
            return {
                data: [],
                status: 401,
                message: 'Authentication required',
            };
        }
        const response = await axiosInstance.post(
            `/cart`,
            { productId },
            { headers }
        );
        return {
            data: response.data,
            status: response.status,
            message: response.data.message,
        };
  } catch (error) {
        console.error('Error adding product to cart:', error);
        return {
            data: [],
            status: 500,
            message: axios.isAxiosError(error) && error.code === 'ECONNABORTED' 
                ? "Request timeout - please try again"
                : "Failed to add product to cart",
        };
    }
}

export async function updateCartProductQuantity(productId: string, count: number) {
    try {
        const headers = await getAuthHeaders();
        if (!headers) {
            return {
                data: [],
                status: 401,
                message: 'Authentication required',
            };
        }
        const response = await axiosInstance.put(
            `/cart/${productId}`,
            { count },
            { headers }
        );
        return {
            data: response.data,
            status: response.status,
            message: response.data.message,
        };
  } catch (error) {
        console.error('Error updating cart quantity:', error);
        return {
            data: [],
            status: 500,
            message: axios.isAxiosError(error) && error.code === 'ECONNABORTED' 
                ? "Request timeout - please try again"
                : "Failed to update cart quantity",
        };
    }
}

export async function removeCartItem(productId: string) {
    try {
        const headers = await getAuthHeaders();
        if (!headers) {
            return {
                data: [],
                status: 401,
                message: 'Authentication required',
            };
        }
        const response = await axiosInstance.delete(`/cart/${productId}`, { headers });
        return {
            data: response.data,
            status: response.status,
            message: response.data.message,
        };
  } catch (error) {
        console.error('Error removing cart item:', error);
        return {
            data: [],
            status: 500,
            message: axios.isAxiosError(error) && error.code === 'ECONNABORTED' 
                ? "Request timeout - please try again"
                : "Failed to remove cart item",
        };
    }
}

export async function clearUserCart() {
    try {
        const headers = await getAuthHeaders();
        if (!headers) {
            return {
                data: [],
                status: 401,
                message: 'Authentication required',
            };
        }
        const response = await axiosInstance.delete(`/cart`, { headers });
        return {
            data: response.data,
            status: response.status,
            message: response.data.message,
        };
  } catch (error) {
        console.error('Error clearing user cart:', error);
        return {
            data: [],
            status: 500,
            message: axios.isAxiosError(error) && error.code === 'ECONNABORTED' 
                ? "Request timeout - please try again"
                : "Failed to clear user cart",
        };
    }
}

