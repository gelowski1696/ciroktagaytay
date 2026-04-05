export interface Package {
  slug: string;
  name: string;
  price: number;
  maxGuests: number;
  highlight: string;
  description: string;
  longDescription: string;
  features: string[];
  images: string[];
}

export type BookingStatus = "pending" | "confirmed" | "cancelled";

export type BookingHistoryAction =
  | "booking_requested"
  | "status_changed"
  | "admin_note_updated";

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  packageSlug: string;
  checkin: string;
  checkout: string;
  guests: number;
  notes?: string;
}

export interface BookingRecord extends BookingFormData {
  id: string;
  reference: string;
  packageName: string;
  nights: number;
  totalPrice: number;
  status: BookingStatus;
  createdAt: string;
  updatedAt?: string;
  adminNotes?: string;
  confirmedAt?: string | null;
  confirmedBy?: string | null;
  cancelledAt?: string | null;
  cancelledBy?: string | null;
}

export interface BookingApiSuccess {
  success: true;
  referenceNumber: string;
}

export interface BookingApiError {
  success: false;
  error: string;
}

export type BookingApiResponse = BookingApiSuccess | BookingApiError;

export interface AvailabilityResponse {
  available: boolean;
}

export interface BlockedRange {
  checkin: string;
  checkout: string;
  status: "confirmed";
}

export interface AvailabilityCalendarResponse {
  unavailableDates: string[];
  blockedRanges: BlockedRange[];
}

export interface BookingHistoryItem {
  id: string;
  bookingId: string;
  action: BookingHistoryAction;
  fromStatus: BookingStatus | null;
  toStatus: BookingStatus | null;
  note: string | null;
  actor: string | null;
  createdAt: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  title: string;
  category: "Resort Views" | "Interiors" | "Guest Moments";
  size: "wide" | "landscape" | "portrait" | "square";
}

export interface ReviewStory {
  name: string;
  image: string;
  summary: string;
  highlight: string;
}

export interface VideoClip {
  src: string;
  title: string;
  description: string;
  duration: string;
}
