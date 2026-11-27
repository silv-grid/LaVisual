/**
 * Central runtime configuration.
 *
 * API_URL points at the Spring Boot backend. It is read from the Vite env
 * variable VITE_API_URL (set per-environment in .env / .env.production or
 * in the hosting provider's dashboard) and falls back to localhost for
 * local development.
 */
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

/**
 * True when a backend is configured for this build (or in local dev).
 * The public Vercel site has no backend yet, so booking, login and the chat
 * widget stay off there and booking links fall back to Facebook.
 */
export const BACKEND_ENABLED = Boolean(import.meta.env.VITE_API_URL) || import.meta.env.DEV;

export const BOOKING_FALLBACK_URL = "https://www.facebook.com/share/1Fj1cgEdN6/?mibextid=wwXIfr";
