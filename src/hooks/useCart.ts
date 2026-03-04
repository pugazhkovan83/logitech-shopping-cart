import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Cart } from '../types/cart.types';
import { fetchCartData } from '../utils/api';

interface UseCartReturn {
  cart: Cart | null;
  removeItem: (productId: number) => void;
  resetCart: () => void;
  itemCount: number;
  totalPrice: number;
}

export const useCart = (initialLimit: number = 6): UseCartReturn => {
  const [cart, setCart] = useState<Cart | null>(null);
  const [originalCart, setOriginalCart] = useState<Cart | null>(null);

  useEffect(() => {
    const loadCart = async () => {
      try {
        const data = await fetchCartData(initialLimit);
        console.log(data, "fetched cart data");
        const cartData = data.carts[0];
        setCart(cartData);
        setOriginalCart(cartData);
      } catch (err) {
        console.error(err);
      }
    };

    loadCart();
  }, [initialLimit]);

  const removeItem = useCallback((productId: number) => {
    if (!cart) return;

    setCart(prevCart => {
      if (!prevCart) return null;

      const updatedProducts = prevCart.products.filter(
        product => product.id !== productId
      );

      return {
        ...prevCart,
        products: updatedProducts,
        total: updatedProducts.reduce(
          (sum, product) => sum + product.price * product.quantity,
          0
        ),
        totalProducts: updatedProducts.length,
      };
    });
  }, [cart]);

  const resetCart = useCallback(() => {
    setCart(originalCart);
  }, [originalCart]);

  const itemCount = useMemo(() => cart?.totalProducts || 0, [cart]);
  const totalPrice = useMemo(() => cart?.total || 0, [cart]);

  return {
    cart,
    removeItem,
    resetCart,
    itemCount,
    totalPrice,
  };
};