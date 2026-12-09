export const BOOKING_PREFILL_STORAGE_KEY = "valtrex-booking-prefill";
export const BOOKING_PREFILL_EVENT = "valtrex-booking-prefill";

export type BookingPrefill = {
  name?: string;
  email?: string;
  phone?: string;
  need?: string;
  details?: string;
  contactMethod?: string;
};

export function readBookingPrefill(): BookingPrefill | null {
  try {
    const raw = sessionStorage.getItem(BOOKING_PREFILL_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as BookingPrefill;
  } catch {
    return null;
  }
}

export function clearBookingPrefill(): void {
  try {
    sessionStorage.removeItem(BOOKING_PREFILL_STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

export function saveBookingPrefill(data: BookingPrefill): void {
  try {
    sessionStorage.setItem(BOOKING_PREFILL_STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new Event(BOOKING_PREFILL_EVENT));
  } catch {
    /* Storage unavailable — caller can still scroll to #book */
  }
}

/** @deprecated Use readBookingPrefill + clearBookingPrefill */
export function consumeBookingPrefill(): BookingPrefill | null {
  const data = readBookingPrefill();
  if (data) clearBookingPrefill();
  return data;
}

export function scrollToBookingSection(): void {
  const target = document.getElementById("book");
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  window.location.hash = "book";
}