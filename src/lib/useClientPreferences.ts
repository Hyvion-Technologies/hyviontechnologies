"use client";

import { useSyncExternalStore } from "react";
import { PRICING_STORAGE_KEY, type CurrencyCode } from "@/data/pricing";

const emptySubscribe = () => () => {};

/**
 * Hydration-safe check: always false on server & initial hydration, true on client.
 */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

let cachedWebGLSupport: boolean | null = null;

function getWebGLSnapshot(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    if (!gl) {
      cachedWebGLSupport = false;
      return false;
    }
    const ext = (gl as WebGLRenderingContext).getExtension("WEBGL_lose_context");
    if (ext) ext.loseContext();
    cachedWebGLSupport = true;
    return true;
  } catch {
    cachedWebGLSupport = false;
    return false;
  }
}

export function useWebGLSupport(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    getWebGLSnapshot,
    () => false
  );
}

const CURRENCY_EVENT = "hyvion:currency-change";

function subscribeCurrency(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener(CURRENCY_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(CURRENCY_EVENT, handler);
  };
}

function getCurrencySnapshot(): CurrencyCode {
  try {
    const saved = window.localStorage.getItem(PRICING_STORAGE_KEY);
    if (saved === "PKR" || saved === "USD") return saved;
  } catch {
    // Ignore storage access errors
  }
  return "PKR";
}

export function useCurrencyPreference(): [CurrencyCode, (next: CurrencyCode) => void] {
  const currency = useSyncExternalStore<CurrencyCode>(
    subscribeCurrency,
    getCurrencySnapshot,
    () => "PKR"
  );

  const setCurrency = (next: CurrencyCode) => {
    try {
      window.localStorage.setItem(PRICING_STORAGE_KEY, next);
      window.dispatchEvent(new Event(CURRENCY_EVENT));
    } catch {
      // Ignore storage write errors
    }
  };

  return [currency, setCurrency];
}

const CONSENT_KEY = "hyvion_analytics_consent";
const CONSENT_EVENT = "hyvion:consent-change";
export type ConsentState = "unknown" | "accepted" | "declined";

function subscribeConsent(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener(CONSENT_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(CONSENT_EVENT, handler);
  };
}

function getConsentSnapshot(): ConsentState {
  try {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (saved === "accepted" || saved === "declined") return saved;
  } catch {
    // Ignore storage access errors
  }
  return "unknown";
}

export function useAnalyticsConsent(): [ConsentState, (next: "accepted" | "declined") => void] {
  const consent = useSyncExternalStore<ConsentState>(
    subscribeConsent,
    getConsentSnapshot,
    () => "unknown"
  );

  const setConsent = (next: "accepted" | "declined") => {
    try {
      window.localStorage.setItem(CONSENT_KEY, next);
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      // Ignore storage write errors
    }
  };

  return [consent, setConsent];
}
