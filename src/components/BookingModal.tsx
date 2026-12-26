import {useEffect, useMemo, useRef, useState} from 'react';
import type {FormEvent} from 'react';
import {
  Calendar,
  Check,
  Clock,
  ShieldCheck,
  Trash2,
  User,
  X,
} from 'lucide-react';
import {
  SALON_SERVICES,
  STYLISTS,
  TIME_SLOTS,
} from '../data/salonData.ts';
import type {BookingRecord, SalonService} from '../data/salonData.ts';

interface BookingModalProps {
  isOpen: boolean;
  initialServiceId?: string;
  initialTab?: 'book' | 'saved';
  bookings: BookingRecord[];
  onClose: () => void;
  onCreateBooking: (booking: BookingRecord) => void;
  onDeleteBooking: (id: string) => void;
}

function getDefaultDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  // Skip Monday (studio closed)
  if (tomorrow.getDay() === 1) {
    tomorrow.setDate(tomorrow.getDate() + 1);
  }
  return tomorrow.toISOString().split('T')[0];
}

function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const parsed = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function generateReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i += 1) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `AURA-${suffix}`;
}

export function BookingModal({
  isOpen,
  initialServiceId,
  initialTab = 'book',
  bookings,
  onClose,
  onCreateBooking,
  onDeleteBooking,
}: BookingModalProps) {
  const [activeTab, setActiveTab] = useState<'book' | 'saved'>(initialTab);
  const [serviceId, setServiceId] = useState<string>(
    initialServiceId || SALON_SERVICES[0].id
  );
  const [stylist, setStylist] = useState<string>(STYLISTS[0]);
  const [date, setDate] = useState<string>(getDefaultDate);
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[1]);
  const [guestName, setGuestName] = useState<string>('');
  const [demoContact, setDemoContact] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [confirmedBooking, setConfirmedBooking] =
    useState<BookingRecord | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(initialTab);
    if (initialServiceId) {
      setServiceId(initialServiceId);
    }
    setConfirmedBooking(null);
    setError('');
  }, [isOpen, initialServiceId, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const selectedService: SalonService = useMemo(
    () =>
      SALON_SERVICES.find((service) => service.id === serviceId) ||
      SALON_SERVICES[0],
    [serviceId]
  );

  const groupedServices = useMemo(() => {
    const groups: Record<string, SalonService[]> = {};
    for (const service of SALON_SERVICES) {
      if (!groups[service.category]) {
        groups[service.category] = [];
      }
      groups[service.category].push(service);
    }
    return groups;
  }, []);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = guestName.trim();
    const trimmedContact = demoContact.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      nameInputRef.current?.focus();
      return;
    }

    if (!date) {
      setError('Please choose a preferred appointment date.');
      return;
    }

    const chosenDay = new Date(`${date}T12:00:00`).getDay();
    if (chosenDay === 1) {
      setError('The studio is closed on Mondays. Please select Tue–Sun.');
      return;
    }

    if (trimmedContact.length < 4) {
      setError(
        'Please enter a sample email or demo contact (no real number needed).'
      );
      return;
    }

    setError('');
    const record: BookingRecord = {
      id: `${Date.now()}`,
      reference: generateReference(),
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      priceLabel: selectedService.priceLabel,
      duration: selectedService.duration,
      stylist,
      date,
      timeSlot,
      guestName: trimmedName,
      demoContact: trimmedContact,
      notes: notes.trim(),
      createdAt: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    onCreateBooking(record);
    setConfirmedBooking(record);
  };

  const resetFormForAnother = () => {
    setConfirmedBooking(null);
    setNotes('');
    setError('');
    setActiveTab('book');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/55 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#E4DFD6] bg-[#FAF9F7] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E4DFD6] bg-white px-6 py-5 sm:px-8">
          <div>
            <h2
              id="booking-modal-title"
              className="font-display text-2xl font-semibold tracking-tight text-[#1C1917] sm:text-3xl"
            >
              Book an Appointment
            </h2>
            <p className="mt-1 text-sm text-[#57534E]">
              Interactive demo reservation · Instant preview confirmation
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#57534E] transition-colors hover:bg-[#F1EFEA] hover:text-[#1C1917] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B4F35]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Interactive view tabs */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E4DFD6] bg-white px-6 py-2.5 sm:px-8">
          <div className="inline-flex items-center gap-1 rounded-lg bg-[#F1EFEA] p-1">
            <button
              type="button"
              onClick={() => setActiveTab('book')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#6B4F35] ${
                activeTab === 'book'
                  ? 'bg-white text-[#1C1917] shadow-sm'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              New Reservation
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('saved')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#6B4F35] ${
                activeTab === 'saved'
                  ? 'bg-white text-[#1C1917] shadow-sm'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Demo Bookings ({bookings.length})
            </button>
          </div>
          <span className="hidden items-center gap-1.5 text-xs text-[#57534E] sm:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5 text-[#6B4F35]" />
            No real phone or payment required
          </span>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          {activeTab === 'saved' ? (
            bookings.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#D6CFC3] bg-white px-6 py-12 text-center">
                <Calendar className="mb-3 h-7 w-7 stroke-[1.5] text-[#6B4F35]" />
                <p className="font-display text-xl font-medium text-[#1C1917]">
                  No demo bookings yet
                </p>
                <p className="mt-1 max-w-sm text-sm text-[#57534E]">
                  Submit a sample reservation to show clients how appointments
                  are captured and confirmed in real time.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('book')}
                  className="mt-5 whitespace-nowrap rounded-lg bg-[#171513] px-5 py-2.5 text-sm font-medium text-[#FAF9F7] transition-colors hover:bg-[#312B27]"
                >
                  Create Demo Booking
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs text-[#57534E]">
                  Saved locally in this browser for demo presentation. Refreshing
                  the page preserves your sample bookings.
                </p>
                <div className="divide-y divide-[#E4DFD6] rounded-lg border border-[#E4DFD6] bg-white">
                  {bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-start"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                          <span className="font-medium text-[#6B4F35] tabular-nums">
                            {booking.reference}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{booking.duration}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            Logged {booking.createdAt}
                          </span>
                        </div>
                        <h3 className="font-medium text-[#1C1917]">
                          {booking.serviceName}
                        </h3>
                        <p className="text-sm text-[#57534E]">
                          {booking.guestName} · {booking.demoContact}
                        </p>
                        <p className="text-xs text-[#57534E]">
                          {formatReadableDate(booking.date)} at{' '}
                          <span className="tabular-nums">
                            {booking.timeSlot}
                          </span>{' '}
                          · {booking.stylist}
                        </p>
                        {booking.notes ? (
                          <p className="pt-1 text-xs italic text-[#57534E]">
                            Note: “{booking.notes}”
                          </p>
                        ) : null}
                      </div>
                      <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end">
                        <span className="text-base font-semibold text-[#1C1917] tabular-nums">
                          {booking.priceLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => onDeleteBooking(booking.id)}
                          aria-label={`Remove booking ${booking.reference}`}
                          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#57534E] transition-colors hover:bg-[#F1EFEA] hover:text-[#1C1917]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          ) : confirmedBooking ? (
            <div className="mx-auto max-w-lg rounded-lg border border-[#E4DFD6] bg-white p-6 text-center sm:p-8">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F1EFEA] text-[#6B4F35]">
                <Check className="h-6 w-6 stroke-[2]" />
              </div>
              <p className="mt-4 text-xs font-medium text-[#6B4F35] tabular-nums">
                Demo Reference · {confirmedBooking.reference}
              </p>
              <h3 className="mt-1 font-display text-3xl font-semibold text-[#1C1917]">
                Reservation Preview Ready
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                In a live client site, this request sends directly to the salon’s
                front desk email or WhatsApp Business inbox—keeping your personal
                number private.
              </p>

              <dl className="mt-6 divide-y divide-[#E4DFD6] border-y border-[#E4DFD6] text-left text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#57534E]">Treatment</dt>
                  <dd className="text-right font-medium text-[#1C1917]">
                    {confirmedBooking.serviceName}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#57534E]">Schedule</dt>
                  <dd className="text-right font-medium text-[#1C1917] tabular-nums">
                    {formatReadableDate(confirmedBooking.date)} ·{' '}
                    {confirmedBooking.timeSlot}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#57534E]">Specialist</dt>
                  <dd className="text-right text-[#1C1917]">
                    {confirmedBooking.stylist}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#57534E]">Guest</dt>
                  <dd className="text-right text-[#1C1917]">
                    {confirmedBooking.guestName} ({confirmedBooking.demoContact})
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#57534E]">Estimated Total</dt>
                  <dd className="text-right font-semibold text-[#1C1917] tabular-nums">
                    {confirmedBooking.priceLabel}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <button
                  type="button"
                  onClick={() => setActiveTab('saved')}
                  className="whitespace-nowrap rounded-lg border border-[#D6CFC3] bg-white px-5 py-2.5 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#F1EFEA]"
                >
                  View Demo Bookings
                </button>
                <button
                  type="button"
                  onClick={resetFormForAnother}
                  className="whitespace-nowrap rounded-lg bg-[#171513] px-5 py-2.5 text-sm font-medium text-[#FAF9F7] transition-colors hover:bg-[#312B27]"
                >
                  Book Another Slot
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid gap-8 lg:grid-cols-[1.35fr_0.95fr]"
            >
              {/* Left: Form Inputs */}
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="booking-service"
                    className="mb-1.5 block text-sm font-medium text-[#1C1917]"
                  >
                    Select Treatment
                  </label>
                  <select
                    id="booking-service"
                    value={serviceId}
                    onChange={(event) => setServiceId(event.target.value)}
                    className="h-11 w-full rounded-lg border border-[#D6CFC3] bg-white px-3.5 text-sm text-[#1C1917] transition-colors focus:border-[#6B4F35] focus:outline-none focus:ring-2 focus:ring-[#6B4F35]/15"
                  >
                    {Object.entries(groupedServices).map(([category, items]) => (
                      <optgroup key={category} label={category}>
                        {items.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name} — {item.priceLabel} ({item.duration})
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="mb-1.5 block text-sm font-medium text-[#1C1917]"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={date}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(event) => {
                        setDate(event.target.value);
                        setError('');
                      }}
                      className="h-11 w-full rounded-lg border border-[#D6CFC3] bg-white px-3.5 text-sm text-[#1C1917] tabular-nums transition-colors focus:border-[#6B4F35] focus:outline-none focus:ring-2 focus:ring-[#6B4F35]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-stylist"
                      className="mb-1.5 block text-sm font-medium text-[#1C1917]"
                    >
                      Specialist
                    </label>
                    <select
                      id="booking-stylist"
                      value={stylist}
                      onChange={(event) => setStylist(event.target.value)}
                      className="h-11 w-full rounded-lg border border-[#D6CFC3] bg-white px-3.5 text-sm text-[#1C1917] transition-colors focus:border-[#6B4F35] focus:outline-none focus:ring-2 focus:ring-[#6B4F35]/15"
                    >
                      {STYLISTS.map((person) => (
                        <option key={person} value={person}>
                          {person}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="mb-2 block text-sm font-medium text-[#1C1917]">
                    Available Time Slots
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const active = timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`whitespace-nowrap shrink-0 rounded-lg border px-3 py-2 text-xs font-medium tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B4F35] ${
                            active
                              ? 'border-[#171513] bg-[#171513] text-[#FAF9F7]'
                              : 'border-[#D6CFC3] bg-white text-[#1C1917] hover:border-[#6B4F35]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="mb-1.5 block text-sm font-medium text-[#1C1917]"
                    >
                      Guest Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="booking-name"
                      type="text"
                      placeholder="e.g., Riya Sharma"
                      value={guestName}
                      onChange={(event) => {
                        setGuestName(event.target.value);
                        setError('');
                      }}
                      className="h-11 w-full rounded-lg border border-[#D6CFC3] bg-white px-3.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] transition-colors focus:border-[#6B4F35] focus:outline-none focus:ring-2 focus:ring-[#6B4F35]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-contact"
                      className="mb-1.5 block text-sm font-medium text-[#1C1917]"
                    >
                      Demo Email or Handle
                    </label>
                    <input
                      id="booking-contact"
                      type="text"
                      placeholder="guest@example.com"
                      value={demoContact}
                      onChange={(event) => {
                        setDemoContact(event.target.value);
                        setError('');
                      }}
                      className="h-11 w-full rounded-lg border border-[#D6CFC3] bg-white px-3.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] transition-colors focus:border-[#6B4F35] focus:outline-none focus:ring-2 focus:ring-[#6B4F35]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="mb-1.5 block text-sm font-medium text-[#1C1917]"
                  >
                    Preferences or Event Notes (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    placeholder="Skin sensitivities, bridal date, hair length..."
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    className="w-full resize-none rounded-lg border border-[#D6CFC3] bg-white px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] transition-colors focus:border-[#6B4F35] focus:outline-none focus:ring-2 focus:ring-[#6B4F35]/15"
                  />
                </div>

                {error ? (
                  <p
                    role="alert"
                    className="rounded-lg border border-[#B45309]/25 bg-[#FEF3C7]/60 px-3.5 py-2.5 text-sm text-[#92400E]"
                  >
                    {error}
                  </p>
                ) : null}
              </div>

              {/* Right: Summary Column */}
              <div className="flex flex-col justify-between rounded-lg border border-[#E4DFD6] bg-white p-6">
                <div>
                  <h3 className="font-display text-2xl font-medium text-[#1C1917]">
                    Appointment Summary
                  </h3>
                  <p className="mt-1 text-xs text-[#57534E]">
                    Studio is open Tue–Sun · Pay at desk after visit
                  </p>

                  <div className="mt-5 space-y-4 border-t border-[#E4DFD6] pt-5 text-sm">
                    <div>
                      <p className="text-xs text-[#57534E]">
                        {selectedService.category}
                      </p>
                      <p className="mt-0.5 font-medium text-[#1C1917]">
                        {selectedService.name}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                        {selectedService.description}
                      </p>
                    </div>

                    <div className="space-y-2.5 border-t border-[#E4DFD6] pt-4 text-xs text-[#57534E]">
                      <div className="flex items-center gap-2.5">
                        <Calendar className="h-4 w-4 shrink-0 text-[#6B4F35]" />
                        <span className="tabular-nums">
                          {formatReadableDate(date)} · {timeSlot}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Clock className="h-4 w-4 shrink-0 text-[#6B4F35]" />
                        <span>Approx. {selectedService.duration}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <User className="h-4 w-4 shrink-0 text-[#6B4F35]" />
                        <span className="truncate">{stylist}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#E4DFD6] pt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-[#57534E]">
                      Estimated Total
                    </span>
                    <span className="font-display text-3xl font-semibold text-[#1C1917] tabular-nums">
                      {selectedService.priceLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#57534E]">
                    Demo mode — no real contact or card charged
                  </p>
                  <button
                    type="submit"
                    className="mt-4 h-11 w-full whitespace-nowrap rounded-lg bg-[#171513] px-5 text-sm font-medium text-[#FAF9F7] transition-colors hover:bg-[#312B27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B4F35]"
                  >
                    Confirm Demo Booking
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
