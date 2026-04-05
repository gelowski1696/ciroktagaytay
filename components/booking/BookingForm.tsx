"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { DatePicker } from "@/components/booking/DatePicker";
import { PriceSummary } from "@/components/booking/PriceSummary";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { packages } from "@/data/packages";
import {
  enumerateStayDates,
  toDateKey,
} from "@/lib/utils";
import type {
  AvailabilityCalendarResponse,
  AvailabilityResponse,
  BookingApiResponse,
} from "@/types";
import { bookingSchema, type BookingSchema } from "@/lib/validations";

type AvailabilityState =
  | { status: "idle"; message: string | null }
  | { status: "checking"; message: string | null }
  | { status: "available"; message: string }
  | { status: "unavailable"; message: string }
  | { status: "error"; message: string };

type CalendarState = {
  unavailableDates: string[];
  isLoading: boolean;
  error: string | null;
};

function getToday() {
  return toDateKey(new Date());
}

export function BookingForm({ initialPackage }: { initialPackage?: string }) {
  const router = useRouter();
  const defaultPackage =
    typeof initialPackage === "string" &&
    packages.some((pkg) => pkg.slug === initialPackage)
      ? initialPackage
      : packages[0].slug;
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [availability, setAvailability] = useState<AvailabilityState>({
    status: "idle",
    message: null,
  });
  const [calendar, setCalendar] = useState<CalendarState>({
    unavailableDates: [],
    isLoading: true,
    error: null,
  });
  const [isPending, startTransition] = useTransition();

  const form = useForm<BookingSchema>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      packageSlug: defaultPackage,
      checkin: "",
      checkout: "",
      guests: 1,
      notes: "",
    },
  });

  const selectedPackageSlug = form.watch("packageSlug");
  const checkin = form.watch("checkin");
  const checkout = form.watch("checkout");
  const guests = form.watch("guests");
  const selectedPackage =
    packages.find((pkg) => pkg.slug === selectedPackageSlug) ?? packages[0];

  useEffect(() => {
    if (defaultPackage !== form.getValues("packageSlug")) {
      form.setValue("packageSlug", defaultPackage);
    }
  }, [defaultPackage, form]);

  useEffect(() => {
    if (guests > selectedPackage.maxGuests) {
      form.setValue("guests", selectedPackage.maxGuests);
    }
  }, [form, guests, selectedPackage.maxGuests]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUnavailableDates() {
      setCalendar({
        unavailableDates: [],
        isLoading: true,
        error: null,
      });

      try {
        const response = await fetch(
          `/api/availability/calendar?package=${encodeURIComponent(selectedPackageSlug)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Could not load booked dates.");
        }

        const payload = (await response.json()) as AvailabilityCalendarResponse;

        if (!controller.signal.aborted) {
          setCalendar({
            unavailableDates: payload.unavailableDates,
            isLoading: false,
            error: null,
          });
        }
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        const message =
          error instanceof Error ? error.message : "Could not load booked dates.";

        setCalendar({
          unavailableDates: [],
          isLoading: false,
          error: message,
        });
      }
    }

    void loadUnavailableDates();

    return () => controller.abort();
  }, [selectedPackageSlug]);

  useEffect(() => {
    if (!checkin) {
      return;
    }

    const blockedDates = new Set(calendar.unavailableDates);

    if (blockedDates.has(checkin)) {
      form.setValue("checkin", "", { shouldValidate: true, shouldDirty: true });
      form.setValue("checkout", "", { shouldValidate: true, shouldDirty: true });
      setAvailability({
        status: "unavailable",
        message: "Your previous selection included dates that are already booked.",
      });
      return;
    }

    if (checkout) {
      const overlapsBlockedDate = enumerateStayDates(checkin, checkout).some((date) =>
        blockedDates.has(date),
      );

      if (overlapsBlockedDate) {
        form.setValue("checkout", "", { shouldValidate: true, shouldDirty: true });
        setAvailability({
          status: "unavailable",
          message: "Those dates overlap an already confirmed stay. Please choose another checkout date.",
        });
      }
    }
  }, [calendar.unavailableDates, checkin, checkout, form]);

  useEffect(() => {
    if (!selectedPackageSlug || !checkin || !checkout) {
      setAvailability({ status: "idle", message: null });
      return;
    }

    const controller = new AbortController();

    const checkAvailability = async () => {
      setAvailability({ status: "checking", message: "Checking availability..." });

      try {
        const response = await fetch(
          `/api/availability?package=${encodeURIComponent(selectedPackageSlug)}&checkin=${checkin}&checkout=${checkout}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Could not verify availability.");
        }

        const payload = (await response.json()) as AvailabilityResponse;

        if (!controller.signal.aborted) {
          setAvailability(
            payload.available
              ? {
                  status: "available",
                  message: "Selected dates are currently available.",
                }
              : {
                  status: "unavailable",
                  message: "Those dates are already booked for this package.",
                },
          );
        }
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        const message =
          error instanceof Error ? error.message : "Could not verify availability.";

        setAvailability({ status: "error", message });
      }
    };

    void checkAvailability();

    return () => controller.abort();
  }, [selectedPackageSlug, checkin, checkout]);

  const onSubmit = form.handleSubmit((values) => {
    setSubmitError(null);

    if (availability.status === "unavailable") {
      setSubmitError("Please choose a different package or date range.");
      return;
    }

    startTransition(async () => {
      try {
        const response = await fetch("/api/bookings", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        });

        const payload = (await response.json()) as BookingApiResponse;

        if (!response.ok || !payload.success) {
          throw new Error(payload.success ? "Request failed." : payload.error);
        }

        router.push(
          `/booking/confirmation?ref=${encodeURIComponent(payload.referenceNumber)}`,
        );
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Could not submit your booking request.";
        setSubmitError(message);
      }
    });
  });

  return (
    <div className="grid gap-6">
      <form
        onSubmit={onSubmit}
        className="grid gap-6 rounded-sm border border-stone-light bg-white p-6 shadow-[0_18px_60px_rgba(44,44,42,0.08)]"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" placeholder="Juan Dela Cruz" {...form.register("name")} />
            {form.formState.errors.name ? (
              <p className="text-sm text-earth">{form.formState.errors.name.message}</p>
            ) : null}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@example.com"
              {...form.register("email")}
            />
            {form.formState.errors.email ? (
              <p className="text-sm text-earth">{form.formState.errors.email.message}</p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+639123456789"
              {...form.register("phone")}
            />
            {form.formState.errors.phone ? (
              <p className="text-sm text-earth">{form.formState.errors.phone.message}</p>
            ) : null}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="packageSlug">Package</Label>
            <Select id="packageSlug" {...form.register("packageSlug")}>
              {packages.map((pkg) => (
                <option key={pkg.slug} value={pkg.slug}>
                  {pkg.name}
                </option>
              ))}
            </Select>
            {form.formState.errors.packageSlug ? (
              <p className="text-sm text-earth">{form.formState.errors.packageSlug.message}</p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="stay-dates">Stay Dates</Label>
          <DatePicker
            checkin={checkin}
            checkout={checkout}
            min={getToday()}
            unavailableDates={calendar.unavailableDates}
            isLoading={calendar.isLoading}
            error={calendar.error}
            onChange={({ checkin: nextCheckin, checkout: nextCheckout }) => {
              form.setValue("checkin", nextCheckin, {
                shouldDirty: true,
                shouldValidate: true,
              });
              form.setValue("checkout", nextCheckout, {
                shouldDirty: true,
                shouldValidate: true,
              });
              setSubmitError(null);
            }}
          />
          {form.formState.errors.checkin ? (
            <p className="text-sm text-earth">{form.formState.errors.checkin.message}</p>
          ) : null}
          {form.formState.errors.checkout ? (
            <p className="text-sm text-earth">{form.formState.errors.checkout.message}</p>
          ) : null}
        </div>

        <div className="grid gap-4 md:grid-cols-[0.45fr_0.55fr]">
          <div className="grid gap-2">
            <Label htmlFor="guests">Guests</Label>
            <Input
              id="guests"
              type="number"
              min={1}
              max={selectedPackage.maxGuests}
              {...form.register("guests", { valueAsNumber: true })}
            />
            <p className="text-sm text-text-muted">
              Maximum of {selectedPackage.maxGuests} guests for this package.
            </p>
            {form.formState.errors.guests ? (
              <p className="text-sm text-earth">{form.formState.errors.guests.message}</p>
            ) : null}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="notes">Special Requests</Label>
            <Textarea
              id="notes"
              placeholder="Arrival time, bedding preference, or celebration details"
              {...form.register("notes")}
            />
            {form.formState.errors.notes ? (
              <p className="text-sm text-earth">{form.formState.errors.notes.message}</p>
            ) : null}
          </div>
        </div>

        {availability.message ? (
          <p
            className={`text-sm ${
              availability.status === "unavailable" || availability.status === "error"
                ? "text-earth"
                : "text-moss"
            }`}
          >
            {availability.message}
          </p>
        ) : null}

        {submitError ? <p className="text-sm text-earth">{submitError}</p> : null}

        <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
          {isPending ? (
            <span className="flex items-center gap-3">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-cream/50 border-t-cream" />
              Submitting...
            </span>
          ) : (
            "Submit Booking Request"
          )}
        </Button>
      </form>

      <PriceSummary
        packageSlug={selectedPackageSlug}
        checkin={checkin}
        checkout={checkout}
        guests={guests || 1}
      />
    </div>
  );
}
