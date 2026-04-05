import { z } from "zod";

function isValidDateString(value: string) {
  const parsed = new Date(`${value}T00:00:00`);

  return !Number.isNaN(parsed.getTime());
}

export const bookingSchema = z
  .object({
    name: z.string().min(2, "Please enter your full name."),
    email: z.string().email("Please enter a valid email address."),
    phone: z
      .string()
      .regex(/^(\+63|0)9\d{9}$/, "Use a valid Philippine mobile number."),
    packageSlug: z.string().min(1, "Please choose a package."),
    checkin: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD.")
      .refine(isValidDateString, "Please select a valid check-in date."),
    checkout: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD.")
      .refine(isValidDateString, "Please select a valid check-out date."),
    guests: z.coerce.number().int().min(1).max(10),
    notes: z.string().max(1000).optional(),
  })
  .refine(
    (data) => new Date(`${data.checkout}T00:00:00`) > new Date(`${data.checkin}T00:00:00`),
    {
      path: ["checkout"],
      message: "Check-out must be at least one day after check-in.",
    },
  );

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export type BookingSchema = z.infer<typeof bookingSchema>;

export const adminNotesSchema = z.object({
  bookingId: z.string().uuid("Invalid booking record."),
  adminNotes: z.string().max(2000, "Keep admin notes under 2000 characters."),
});

export const adminStatusSchema = z.object({
  bookingId: z.string().uuid("Invalid booking record."),
  action: z.enum(["confirm", "cancel"]),
});

export type AdminNotesSchema = z.infer<typeof adminNotesSchema>;
export type AdminStatusSchema = z.infer<typeof adminStatusSchema>;
