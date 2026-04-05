import { clsx, type ClassValue } from "clsx";
import { nanoid } from "nanoid";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPHP(amount: number) {
  return `₱${amount.toLocaleString("en-PH")}`;
}

export function formatDate(date: string | Date) {
  const parsed = typeof date === "string" ? new Date(date) : date;

  return parsed.toLocaleDateString("en-PH", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function formatDateTime(date: string | Date) {
  const parsed = typeof date === "string" ? new Date(date) : date;

  return parsed.toLocaleString("en-PH", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function parseDateString(value: string) {
  return new Date(`${value}T00:00:00`);
}

export function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function addDays(date: Date, amount: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

export function calculateNights(checkin: string, checkout: string) {
  const checkinDate = parseDateString(checkin);
  const checkoutDate = parseDateString(checkout);
  const difference = checkoutDate.getTime() - checkinDate.getTime();

  return Math.max(1, Math.ceil(difference / (1000 * 60 * 60 * 24)));
}

export function enumerateStayDates(checkin: string, checkout: string) {
  const dates: string[] = [];
  let cursor = parseDateString(checkin);
  const end = parseDateString(checkout);

  while (cursor < end) {
    dates.push(toDateKey(cursor));
    cursor = addDays(cursor, 1);
  }

  return dates;
}

export function generateRef() {
  return `CRK-${nanoid(4).toUpperCase()}-${Date.now().toString().slice(-4)}`;
}
