import { useState } from "react";
import type { Product } from "../types";

export const useInventory = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const addProduct = (name: string, price: number, quantity: number) => {
    const newProduct: Product = {
      id: Date.now(),
      name,
      price,
      quantity,
    };

    setProducts([...products, newProduct]);
  };

  const updateQuantity = (id: number, amount: number) => {
    setProducts(
      products.map((product) =>
        product.id === id
          ? { ...product, quantity: Math.max(0, product.quantity + amount) }
          : product
      )
    );
  };

  const deleteProduct = (id: number) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  return {
    products,
    addProduct,
    updateQuantity,
    deleteProduct,
  };
};