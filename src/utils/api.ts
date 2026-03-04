import type { CartResponse } from "../types/cart.types";

export async function fetchCartData(limit: number = 6): Promise<CartResponse> {
  const now = Date.now();

  try {
    const response = await fetch(
      `https://dummyjson.com/carts?limit=2&select=id,products,total,userId`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch cart data');
    }

    const data: CartResponse = await response.json();
    if (data.carts[0]) {
      data.carts[0].products = data.carts[0].products.slice(0, limit);
      data.carts[0].total = data.carts[0].products.reduce(
        (sum, product) => sum + product.price * product.quantity,
        0
      );
    }
    
    return data;
  } catch (error) {
    console.error('Error fetching cart:', error);
    throw error;
  }
}