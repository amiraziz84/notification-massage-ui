import React, { createContext, useEffect, useState } from "react";
import { fetchNotifications } from "../services/api";

export const ProductCacheContext = createContext();

export default function ProductCacheProvider({ children }) {
  const [cachedProducts, setCachedProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchNotifications();
        setCachedProducts(data);
      } catch (error) {
        console.error("❌ Error fetching cached data:", error);
      }
    };

    loadProducts();
  }, []);

  return (
    <ProductCacheContext.Provider value={{ cachedProducts }}>
      {children}
    </ProductCacheContext.Provider>
  );
}
