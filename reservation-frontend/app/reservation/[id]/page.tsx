"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useIsAdminUser } from "@/app/auth/AuthHooks";
import { ReservationService, type Reservation } from "../ReservationService";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";

function languageInitials(language?: string | null) {
  if (!language) return "??";
  return language
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function ReservationDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const isAdmin = useIsAdminUser();
  const reservationId = params.id as string;
  const [reservation, setReservation] = useState<Reservation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState<string | null>(null);
  const [cancelSuccess, setCancelSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!reservationId) return;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        setReservation(await ReservationService.getReservation(reservationId));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load reservation");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [reservationId]);

  async function handleCancel() {
    setCancelError(null);
    setCancelSuccess(null);
    setCancelling(true);
    try {
      const result = await ReservationService.cancelReservation(reservationId);
      if (!result.success) { setCancelError(result.message); return; }
      setCancelSuccess(result.message);
      setTimeout(() => router.push("/reservation"), 1200);
    } catch (err) {
      setCancelError(err instanceof Error ? err.message : "Failed to cancel reservation");
    } finally {
      setCancelling(false);
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <Card><CardContent className="py-16 text-center text-sm text-[#6b6256]">Loading reservation...</CardContent></Card>
      </div>
    );
  }

  if (error || !reservation) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <Alert variant="destructive">
          <AlertDescription>{error ?? "Reservation not found"}</AlertDescription>
        </Alert>
        <Link href="/reservation" className={`mt-4 inline-flex ${buttonVariants({ variant: "outline" })}`}>
          Back to reservations
        </Link>
      </div>
    );
  }

  const session = reservation.session;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <Link href="/reservation" className="text-sm font-semibold text-[#0f766e] hover:text-[#115e59]">
          Back to reservations
        </Link>
      </div>

      <Card className="word-ribbon">
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="language-mark">{languageInitials(session?.language)}</span>
              <div>
                <CardTitle>Reservation Details</CardTitle>
              </div>
            </div>
            <Badge variant="success">Confirmed</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="mb-3 font-mono text-sm font-bold uppercase text-[#6b6256]">Session</h3>
              <dl className="space-y-2 text-sm">
                <div><dt className="text-[#6b6256]">Language</dt><dd className="mt-0.5 font-medium text-[#172026]">{session?.language ?? "-"}</dd></div>
                <div><dt className="text-[#6b6256]">Date</dt><dd className="mt-0.5 font-medium text-[#172026]">{session?.date ?? "-"}</dd></div>
                <div><dt className="text-[#6b6256]">Time</dt><dd className="mt-0.5 font-medium text-[#172026]">{session?.time ?? "-"}</dd></div>
                <div><dt className="text-[#6b6256]">Location</dt><dd className="mt-0.5 font-medium text-[#172026]">{session?.location ?? "-"}</dd></div>
                <div><dt className="text-[#6b6256]">Total seats</dt><dd className="mt-0.5 font-medium text-[#172026]">{session?.numberOfSeats ?? "-"}</dd></div>
              </dl>
            </div>
            <div>
              <h3 className="mb-3 font-mono text-sm font-bold uppercase text-[#6b6256]">Booking</h3>
              <dl className="space-y-2 text-sm">
                <div><dt className="text-[#6b6256]">Reservation ID</dt><dd className="mt-0.5 break-all font-mono text-xs text-[#45515a]">{reservation.id}</dd></div>
                <div><dt className="text-[#6b6256]">Reserved at</dt><dd className="mt-0.5 font-medium text-[#172026]">{new Date(reservation.reservedAt).toLocaleString()}</dd></div>
              </dl>
            </div>
          </div>

          {cancelError && (
            <Alert variant="destructive"><AlertDescription>{cancelError}</AlertDescription></Alert>
          )}
          {cancelSuccess && (
            <Alert variant="success"><AlertDescription>{cancelSuccess}</AlertDescription></Alert>
          )}

          <div className="flex flex-wrap gap-3 border-t border-[#dfceb2] pt-4">
            <Link href="/reservation" className={buttonVariants({ variant: "outline" })}>
              Back to list
            </Link>
            {!isAdmin && (
              <Link href="/reservation/book" className={buttonVariants({ variant: "secondary" })}>
                Book another
              </Link>
            )}
            {!isAdmin && (
              <Button variant="destructive" disabled={cancelling} onClick={handleCancel}>
                {cancelling ? "Cancelling..." : "Cancel booking"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
