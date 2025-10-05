"use server"

import { fetchWithTimeout } from "@/lib/fetch-utils";

async function getProducts() {
  try {
    const response = await fetchWithTimeout("https://ecommerce.routemisr.com/api/v1/products", {
      next: { revalidate: 1800 },
      timeout: 15000, // 15 seconds timeout
    });

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await response.json();

    return {
      data: data.data,
      status: response.status,
      message: data.message,
    };
  } catch (error) {
    console.error('Error fetching products:', error);
    return {
      data: [],
      status: 500,
      message: error instanceof Error ? error.message : "There is Error API",
    };
  }
}


async function getproductsdetails(id: string) {
  try {
    const res = await fetchWithTimeout(`https://ecommerce.routemisr.com/api/v1/products/${id}`, {
      next: { revalidate: 1800 },
      timeout: 15000, // 15 seconds timeout
    })

    if (!res.ok) {
      return {
        data: [],
        status: res.status,
        message: "Error fetching product"
      }
    }

    const json = await res.json()
    return {
      data: json.data,
      status: res.status,
      message: json.message
    }
  } catch (error) {
    console.error('Error fetching product details:', error);
    return {
      data: [],
      status: 500,
      message: error instanceof Error ? error.message : "There is Error API"
    }
  }
}



export{
    getProducts,
    getproductsdetails
}
