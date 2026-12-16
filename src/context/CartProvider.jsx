import { useState, useCallback, useMemo } from "react";
import { CartContext } from "./cart-context.js";
import useLocalStorage from "../hooks/useLocalStorage.js";

export default function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage("cart", []);
  const [lastOrder, setLastOrder] = useState(null);
  const [view, setView] = useState("cart");
  const [selectedVendorId, setSelectedVendorId] = useState(null);

  // Calculate total quantity of items in cart
  const cartCount = cart.reduce((sum, line) => sum + line.qty, 0);

  // Calculate total price
  const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0);

  const addToCart = useCallback(
    (item) => {
      setCart((prev) => {
        const existing = prev.find((line) => line.item.id === item.id);

        if (existing) {
          return prev.map((line) =>
            line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line,
          );
        }

        return [...prev, { item, qty: 1 }];
      });
    },
    [setCart],
  );

  // Change item quantity
  const changeQty = useCallback(
    (itemId, delta) => {
      setCart((prev) =>
        prev
          .map((line) =>
            line.item.id === itemId ? { ...line, qty: line.qty + delta } : line,
          )
          .filter((line) => line.qty > 0),
      );
    },
    [setCart],
  );

  // Remove item from cart
  const removeFromCart = useCallback(
    (itemId) => {
      setCart((prev) => prev.filter((line) => line.item.id !== itemId));
    },
    [setCart],
  );

  // Clear entire cart
  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);

  // Values shared with other components
  const value = useMemo(
    () => ({
      cart,
      lastOrder,
      cartCount,
      total,

      selectedVendorId,
      setSelectedVendorId,

      view,
      setView,

      addToCart,
      changeQty,
      removeFromCart,
      clearCart,

      setLastOrder,
    }),
    [cart, addToCart, changeQty, removeFromCart, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
