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

export async function getUserWishlist() {
    try {
        const headers = await getAuthHeaders();
        if (!headers) {
            return {
                data: [],
                status: 401,
                message: 'Authentication required',
            };
        }
        const response = await axiosInstance.get(`/wishlist`, { headers });
        return {
            data: response.data,
            status: response.status,
            message: response.data.message,
        };
  } catch (error) {
        console.error('Error fetching wishlist:', error);
        return {
            data: [],
            status: 500,
            message: axios.isAxiosError(error) && error.code === 'ECONNABORTED' 
                ? "Request timeout - please try again"
                : "There is Error API",
        };
    }
}

export async function addProductToWishlist(productId: string) {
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
            `/wishlist`,
            { productId },
            { headers }
        );
        return {
            data: response.data,
            status: response.status,
            message: response.data.message,
        };
  } catch (error) {
        console.error('Error adding to wishlist:', error);
        return {
            data: [],
            status: 500,
            message: axios.isAxiosError(error) && error.code === 'ECONNABORTED' 
                ? "Request timeout - please try again"
                : "Failed to add product to wishlist",
        };
    }
}

export async function removeProductFromWishlist(productId: string) {
    try {
        const headers = await getAuthHeaders();
        if (!headers) {
            return {
                data: [],
                status: 401,
                message: 'Authentication required',
            };
        }
        const response = await axiosInstance.delete(`/wishlist/${productId}`, { headers });
        return {
            data: response.data,
            status: response.status,
            message: response.data.message,
        };
  } catch (error) {
        console.error('Error removing from wishlist:', error);
        return {
            data: [],
            status: 500,
            message: axios.isAxiosError(error) && error.code === 'ECONNABORTED' 
                ? "Request timeout - please try again"
                : "Failed to remove product from wishlist",
        };
    }
}


