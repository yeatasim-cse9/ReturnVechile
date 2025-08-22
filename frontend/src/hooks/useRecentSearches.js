import { useState, useEffect } from "react";

export const useRecentSearches = (key = "recentCities", maxItems = 5) => {
  const [recentItems, setRecentItems] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem(key);
    if (stored) {
      try {
        setRecentItems(JSON.parse(stored));
      } catch (error) {
        console.error("Error loading recent searches:", error);
      }
    }
  }, [key]);

  const addRecentItem = (item) => {
    if (!item || typeof item !== "string") return;

    setRecentItems((prev) => {
      const filtered = prev.filter(
        (i) => i.toLowerCase() !== item.toLowerCase()
      );
      const updated = [item, ...filtered].slice(0, maxItems);
      localStorage.setItem(key, JSON.stringify(updated));
      return updated;
    });
  };

  const clearRecentItems = () => {
    setRecentItems([]);
    localStorage.removeItem(key);
  };

  return { recentItems, addRecentItem, clearRecentItems };
};
