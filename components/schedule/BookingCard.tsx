import { Card } from "@/components/ui/Card";
import { StatusBadge } from "./StatusBadge";
import { formatDateTime } from "@/lib/utils/formatDate";
import type { Appointment } from "@/types";

interface BookingCardProps {
  booking: Appointment;
}

export function BookingCard({ booking }: BookingCardProps) {
  return (
    <Card hover className="animate-fade-in">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-medium text-ink">
            {booking.method === "daring" ? "Sesi Daring" : "Sesi Luring"}
          </p>
          <p className="text-sm text-graphite mt-0.5">
            {formatDateTime(booking.scheduled_at)}
          </p>
        </div>
        <StatusBadge status={booking.status} />
      </div>

      {booking.topic && (
        <p className="text-sm text-graphite mb-3 line-clamp-2">
          <span className="text-ink font-medium">Topik:</span> {booking.topic}
        </p>
      )}

      {booking.status === "approved" && booking.meeting_link && (
        <a
          href={booking.meeting_link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-amethyst text-ink rounded-button text-sm font-medium hover:bg-amethyst/80 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
          Buka link meeting
        </a>
      )}

      {booking.status === "rejected" && booking.rejection_note && (
        <div className="mt-3 px-4 py-3 rounded-button bg-danger/10 border border-danger/20 text-sm text-danger">
          <span className="font-medium">Alasan:</span> {booking.rejection_note}
        </div>
      )}

      {booking.method === "luring" && booking.location_note && (
        <p className="text-xs text-deep-plum mt-3">📍 {booking.location_note}</p>
      )}
    </Card>
  );
}
