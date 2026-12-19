"use client";

import { useCallback, useEffect, useState } from "react";
import { PRICING_CONFIG, type Currency } from "@/data/pricing";

const STORAGE_KEY = "hyvion_currency";

export function useCurrencyPreference() {
  const [currency, setCurrencyState] = useState<Currency>(
    PRICING_CONFIG.defaultCurrency
  );

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "PKR" || saved === "USD") {
        setCurrencyState(saved);
      }
    } catch {
      // Ignore storage errors (private browsing / disabled storage)
    }
  }, []);

  const setCurrency = useCallback((next: Currency) => {
    setCurrencyState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return { currency, setCurrency };
}
