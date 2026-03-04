import React, { useState, useEffect, useRef, useCallback } from "react";
import { useCart } from "../../hooks/useCart";
import { CartItem } from "../CartItem/CartItem";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";
import styles from "./Cart.module.css";

export const Cart: React.FC = () => {
  const [itemLimit] = useState(6);
  const { cart, removeItem, resetCart, itemCount, totalPrice } =
    useCart(itemLimit);

  const cartRef = useRef<HTMLDivElement>(null);

  // Event delegation - single listener for all remove buttons
  const handleRemoveClick = useCallback(
    (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const removeButton = target.closest("[data-remove-id]");

      if (removeButton) {
        const productId = removeButton.getAttribute("data-remove-id");
        if (productId) {
          removeItem(parseInt(productId));
        }
      }
    },
    [removeItem],
  );

  // Add single event listener to parent container
  useEffect(() => {
    const cartElement = cartRef.current;
    if (cartElement) {
      cartElement.addEventListener("click", handleRemoveClick);

      // Cleanup
      return () => {
        cartElement.removeEventListener("click", handleRemoveClick);
      };
    }
    console.log("[handleRemoveClick]");
  }, [handleRemoveClick]);

  return (
    <div className={styles.container} ref={cartRef}>
      <header className={styles.header}>
        <h1 className={styles.title}>Shopping Cart</h1>
        <ThemeToggle />
      </header>

      <div className={styles.summary}>
        <p className={styles.count}>
          Cart contains {itemCount} {itemCount === 1 ? "product" : "products"}
        </p>
        <p className={styles.total}>Total: ${totalPrice.toFixed(2)}</p>
      </div>

      {cart && cart.products.length > 0 ? (
        <>
          <div className={styles.productGrid}>
            {cart.products.map((product) => (
              <CartItem
                key={product.id}
                product={product}
                // onRemove={removeItem}
              />
            ))}
          </div>

          <div className={styles.actions}>
            <button onClick={resetCart} className={styles.resetButton}>
              Reset
            </button>
          </div>
        </>
      ) : (
        <div className={styles.emptyCart}>
          <p>Your cart is empty</p>
          <button onClick={resetCart} className={styles.resetButton}>
            Reset
          </button>
        </div>
      )}
    </div>
  );
};
