import React, { memo } from "react";
import type { Product } from "../../types/cart.types";
import styles from "./CartItem.module.css";

interface CartItemProps {
  product: Product;
  // onRemove: (id: number) => void;
}

export const CartItem: React.FC<CartItemProps> = memo(
  ({
    product,
    // onRemove
  }) => {
    // const handleRemove = () => {
    //   onRemove(product.id);
    // };

    return (
      <div className={styles.productCard}>
        <div className={styles.cardContent}>
          <h3 className={styles.productTitle}>{product.title}</h3>
          <p className={styles.productPrice}>${product.price.toFixed(2)}</p>
          <p className={styles.productQuantity}>Qty: {product.quantity}</p>
          {/* <button onClick={handleRemove} className={styles.removeButton}>
            Remove
          </button> */}

          <button data-remove-id={product.id} className={styles.removeButton}>
            Remove
          </button>
        </div>
      </div>
    );
  },
);
