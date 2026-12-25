import React, { useMemo, useState } from 'react';
import { CheckCircle2, MessageCircle, Phone, Send, AlertCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { STAYS } from '../data/resort';
import {
  addDaysISO,
  buildWeb3FormsPayload,
  getTodayISO,
  validateRoomBooking,
  validateTableBooking,
  type RoomBookingInput,
  type TableBookingInput,
  type ValidationErrors,
} from '../utils/booking';
import { ArtPlate } from './ArtPlates';
import { FloatingAccent, PaperPlaneSvg, SeagullSvg } from './FlyingElements';

const TIME_SLOTS = [
  '8:00 AM',
  '9:30 AM',
  '12:30 PM',
  '1:30 PM',
  '2:30 PM',
  '6:30 PM',
  '7:30 PM',
  '8:30 PM',
  '9:30 PM',
];

async function submitToWeb3Forms(
  type: 'room' | 'table',
  data: RoomBookingInput | TableBookingInput,
): Promise<{ ok: boolean; message?: string }> {
  // Honeypot guard
  if (data.botcheck && data.botcheck.trim().length > 0) {
    return { ok: true };
  }

  const payload = buildWeb3FormsPayload(type, SITE_CONFIG.web3formsAccessKey, data);

  try {
    const response = await fetch(SITE_CONFIG.web3formsEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = (await response.json().catch(() => null)) as
      | { success?: boolean; message?: string }
      | null;

    if (!response.ok || !result?.success) {
      return {
        ok: false,
        message:
          result?.message ||
          'We could not deliver your request online right now. Please try again or call our desk.',
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      message:
        'Network error while sending your request. Please check your connection, try again, or call us directly.',
    };
  }
}

export function RoomBookingForm({ defaultStay }: { defaultStay?: string }) {
  const todayISO = useMemo(() => getTodayISO(), []);
  const defaultCheckIn = useMemo(() => addDaysISO(todayISO, 2), [todayISO]);
  const defaultCheckOut = useMemo(() => addDaysISO(todayISO, 4), [todayISO]);

  const [form, setForm] = useState<RoomBookingInput>({
    checkIn: defaultCheckIn,
    checkOut: defaultCheckOut,
    guests: '2',
    stayName: defaultStay || STAYS[0].name,
    name: '',
    phone: '',
    email: '',
    note: '',
    botcheck: '',
  });
  const [errors, setErrors] = useState<ValidationErrors<keyof RoomBookingInput>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateRoomBooking(form, todayISO);
    setErrors(validation);
    setServerError('');

    if (Object.keys(validation).length > 0) {
      return;
    }

    setStatus('submitting');
    const res = await submitToWeb3Forms('room', form);
    if (res.ok) {
      setStatus('success');
    } else {
      setStatus('error');
      setServerError(res.message || 'Unable to submit request.');
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        className="bg-[#FAF9F6] border border-[#C49A50]/50 p-6 sm:p-8 text-center"
      >
        <CheckCircle2 className="w-10 h-10 text-[#1D2A44] mx-auto mb-3" />
        <p className="font-display italic text-2xl sm:text-3xl text-[#1D2A44]">
          Request received. We will call to confirm.
        </p>
        <p className="text-sm text-[#1D2A44]/75 mt-2 max-w-md mx-auto">
          Thank you, {form.name}. Our reception desk notes your preferred dates for {form.stayName}.
          No payment or live room hold is taken online.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#1D2A44] text-[#FFFFFF] hover:bg-[#1D2A44]/90 transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4" />
            Call to book
          </a>
          <a
            href={SITE_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#1D2A44]/25 text-[#1D2A44] hover:bg-[#DCEBF5] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            Chat with us
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setForm((prev) => ({ ...prev, name: '', phone: '', email: '', note: '' }));
            }}
            className="text-sm underline underline-offset-4 text-[#1D2A44]/75 hover:text-[#E4703A] px-2 py-2"
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <p className="text-xs text-[#1D2A44]/70">
        Stay enquiries are sent as booking requests — we do not display live room inventory.
      </p>

      {/* Honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="room-botcheck">Leave blank</label>
        <input
          id="room-botcheck"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.botcheck}
          onChange={(e) => setForm({ ...form, botcheck: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="room-checkin" className="block text-xs font-medium text-[#1D2A44] mb-1.5">
            Check-in
          </label>
          <input
            id="room-checkin"
            type="date"
            min={todayISO}
            value={form.checkIn}
            onChange={(e) => {
              const nextIn = e.target.value;
              setForm((prev) => ({
                ...prev,
                checkIn: nextIn,
                checkOut: prev.checkOut && prev.checkOut <= nextIn ? addDaysISO(nextIn, 1) : prev.checkOut,
              }));
              setErrors((prev) => ({ ...prev, checkIn: undefined, checkOut: undefined }));
            }}
            className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#1D2A44]/20 text-sm text-[#1D2A44] focus:border-[#E4703A] focus:outline-none"
          />
          {errors.checkIn && <p className="text-xs text-[#B93818] mt-1">{errors.checkIn}</p>}
        </div>

        <div>
          <label htmlFor="room-checkout" className="block text-xs font-medium text-[#1D2A44] mb-1.5">
            Check-out
          </label>
          <input
            id="room-checkout"
            type="date"
            min={form.checkIn ? addDaysISO(form.checkIn, 1) : addDaysISO(todayISO, 1)}
            value={form.checkOut}
            onChange={(e) => {
              setForm({ ...form, checkOut: e.target.value });
              setErrors((prev) => ({ ...prev, checkOut: undefined }));
            }}
            className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#1D2A44]/20 text-sm text-[#1D2A44] focus:border-[#E4703A] focus:outline-none"
          />
          {errors.checkOut && <p className="text-xs text-[#B93818] mt-1">{errors.checkOut}</p>}
        </div>

        <div>
          <label htmlFor="room-guests" className="block text-xs font-medium text-[#1D2A44] mb-1.5">
            Guests
          </label>
          <select
            id="room-guests"
            value={form.guests}
            onChange={(e) => {
              setForm({ ...form, guests: e.target.value });
              setErrors((prev) => ({ ...prev, guests: undefined }));
            }}
            className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#1D2A44]/20 text-sm text-[#1D2A44] focus:border-[#E4703A] focus:outline-none"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={String(n)}>
                {n} {n === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
          {errors.guests && <p className="text-xs text-[#B93818] mt-1">{errors.guests}</p>}
        </div>

        <div>
          <label htmlFor="room-stay" className="block text-xs font-medium text-[#1D2A44] mb-1.5">
            Preferred stay
          </label>
          <select
            id="room-stay"
            value={form.stayName}
            onChange={(e) => {
              setForm({ ...form, stayName: e.target.value });
              setErrors((prev) => ({ ...prev, stayName: undefined }));
            }}
            className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#1D2A44]/20 text-sm text-[#1D2A44] focus:border-[#E4703A] focus:outline-none"
          >
            {STAYS.map((stay) => (
              <option key={stay.id} value={stay.name}>
                {stay.name}
              </option>
            ))}
          </select>
          {errors.stayName && <p className="text-xs text-[#B93818] mt-1">{errors.stayName}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="room-name" className="block text-xs font-medium text-[#1D2A44] mb-1.5">
            Full name
          </label>
          <input
            id="room-name"
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => {
              setForm({ ...form, name: e.target.value });
              setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#1D2A44]/20 text-sm text-[#1D2A44] placeholder:text-[#1D2A44]/40 focus:border-[#E4703A] focus:outline-none"
          />
          {errors.name && <p className="text-xs text-[#B93818] mt-1">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="room-phone" className="block text-xs font-medium text-[#1D2A44] mb-1.5">
            Phone number
          </label>
          <input
            id="room-phone"
            type="tel"
            placeholder="+91 98000 00000"
            value={form.phone}
            onChange={(e) => {
              setForm({ ...form, phone: e.target.value });
              setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#1D2A44]/20 text-sm text-[#1D2A44] placeholder:text-[#1D2A44]/40 focus:border-[#E4703A] focus:outline-none"
          />
          {errors.phone && <p className="text-xs text-[#B93818] mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="room-email" className="block text-xs font-medium text-[#1D2A44] mb-1.5">
            Email address
          </label>
          <input
            id="room-email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => {
              setForm({ ...form, email: e.target.value });
              setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#1D2A44]/20 text-sm text-[#1D2A44] placeholder:text-[#1D2A44]/40 focus:border-[#E4703A] focus:outline-none"
          />
          {errors.email && <p className="text-xs text-[#B93818] mt-1">{errors.email}</p>}
        </div>
      </div>

      {status === 'error' && serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 bg-[#FBE3D0]/70 border border-[#E4703A]/50 text-sm text-[#1D2A44]"
        >
          <AlertCircle className="w-4 h-4 text-[#B93818] shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">{serverError}</p>
            <p className="text-xs text-[#1D2A44]/75 mt-1">
              For this demo site, add a valid Web3Forms key in <code>src/config/site.ts</code> or reach us directly below.
            </p>
          </div>
        </div>
      )}

      <div className="pt-2 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2 h-12 px-7 text-sm font-medium bg-[#E4703A] text-[#FFFFFF] hover:bg-[#cf5e2a] disabled:opacity-60 transition-colors whitespace-nowrap"
        >
          <Send className="w-4 h-4" />
          {status === 'submitting' ? 'Sending request…' : 'Send room request'}
        </button>

        <a
          href={SITE_CONFIG.phoneHref}
          className="inline-flex items-center justify-center gap-2 h-12 px-5 text-sm font-medium border border-[#1D2A44]/25 bg-[#FFFFFF] text-[#1D2A44] hover:bg-[#DCEBF5] transition-colors whitespace-nowrap"
        >
          <Phone className="w-4 h-4" />
          Call to book
        </a>

        <a
          href={SITE_CONFIG.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 h-12 px-5 text-sm font-medium border border-[#1D2A44]/25 bg-[#FFFFFF] text-[#1D2A44] hover:bg-[#FBE3D0] transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" />
          Chat with us
        </a>
      </div>
    </form>
  );
}

export function TableBookingForm() {
  const todayISO = useMemo(() => getTodayISO(), []);
  const [form, setForm] = useState<TableBookingInput>({
    date: addDaysISO(todayISO, 1),
    time: '7:30 PM',
    guests: '2',
    name: '',
    phone: '',
    note: '',
    botcheck: '',
  });
  const [errors, setErrors] = useState<ValidationErrors<keyof TableBookingInput>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateTableBooking(form, todayISO);
    setErrors(validation);
    setServerError('');

    if (Object.keys(validation).length > 0) {
      return;
    }

    setStatus('submitting');
    const res = await submitToWeb3Forms('table', form);
    if (res.ok) {
      setStatus('success');
    } else {
      setStatus('error');
      setServerError(res.message || 'Unable to submit request.');
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        className="bg-[#FAF9F6] border border-[#C49A50]/50 p-6 sm:p-8 text-center"
      >
        <CheckCircle2 className="w-10 h-10 text-[#1D2A44] mx-auto mb-3" />
        <p className="font-display italic text-2xl sm:text-3xl text-[#1D2A44]">
          Request received. We will call to confirm.
        </p>
        <p className="text-sm text-[#1D2A44]/75 mt-2 max-w-md mx-auto">
          Thank you, {form.name}. Our kitchen host has your table request for {form.guests} on{' '}
          {form.date} at {form.time}.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#1D2A44] text-[#FFFFFF] hover:bg-[#1D2A44]/90 transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4" />
            Call to book
          </a>
          <a
            href={SITE_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#1D2A44]/25 text-[#1D2A44] hover:bg-[#DCEBF5] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            Chat with us
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setForm((prev) => ({ ...prev, name: '', phone: '', note: '' }));
            }}
            className="text-sm underline underline-offset-4 text-[#1D2A44]/75 hover:text-[#E4703A] px-2 py-2"
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <p className="text-xs text-[#1D2A44]/70">
        Table bookings are confirmed by phone — terrace seating requests depend on breeze and sunset timing.
      </p>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="table-botcheck">Leave blank</label>
        <input
          id="table-botcheck"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.botcheck}
          onChange={(e) => setForm({ ...form, botcheck: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="table-date" className="block text-xs font-medium text-[#1D2A44] mb-1.5">
            Date
          </label>
          <input
            id="table-date"
            type="date"
            min={todayISO}
            value={form.date}
            onChange={(e) => {
              setForm({ ...form, date: e.target.value });
              setErrors((prev) => ({ ...prev, date: undefined }));
            }}
            className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#1D2A44]/20 text-sm text-[#1D2A44] focus:border-[#E4703A] focus:outline-none"
          />
          {errors.date && <p className="text-xs text-[#B93818] mt-1">{errors.date}</p>}
        </div>

        <div>
          <label htmlFor="table-time" className="block text-xs font-medium text-[#1D2A44] mb-1.5">
            Time
          </label>
          <select
            id="table-time"
            value={form.time}
            onChange={(e) => {
              setForm({ ...form, time: e.target.value });
              setErrors((prev) => ({ ...prev, time: undefined }));
            }}
            className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#1D2A44]/20 text-sm text-[#1D2A44] focus:border-[#E4703A] focus:outline-none"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.time && <p className="text-xs text-[#B93818] mt-1">{errors.time}</p>}
        </div>

        <div>
          <label htmlFor="table-guests" className="block text-xs font-medium text-[#1D2A44] mb-1.5">
            Guests
          </label>
          <select
            id="table-guests"
            value={form.guests}
            onChange={(e) => {
              setForm({ ...form, guests: e.target.value });
              setErrors((prev) => ({ ...prev, guests: undefined }));
            }}
            className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#1D2A44]/20 text-sm text-[#1D2A44] focus:border-[#E4703A] focus:outline-none"
          >
            {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
              <option key={n} value={String(n)}>
                {n} {n === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
          {errors.guests && <p className="text-xs text-[#B93818] mt-1">{errors.guests}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="table-name" className="block text-xs font-medium text-[#1D2A44] mb-1.5">
            Name
          </label>
          <input
            id="table-name"
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => {
              setForm({ ...form, name: e.target.value });
              setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#1D2A44]/20 text-sm text-[#1D2A44] placeholder:text-[#1D2A44]/40 focus:border-[#E4703A] focus:outline-none"
          />
          {errors.name && <p className="text-xs text-[#B93818] mt-1">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="table-phone" className="block text-xs font-medium text-[#1D2A44] mb-1.5">
            Phone number
          </label>
          <input
            id="table-phone"
            type="tel"
            placeholder="+91 98000 00000"
            value={form.phone}
            onChange={(e) => {
              setForm({ ...form, phone: e.target.value });
              setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#1D2A44]/20 text-sm text-[#1D2A44] placeholder:text-[#1D2A44]/40 focus:border-[#E4703A] focus:outline-none"
          />
          {errors.phone && <p className="text-xs text-[#B93818] mt-1">{errors.phone}</p>}
        </div>
      </div>

      {status === 'error' && serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 bg-[#FBE3D0]/70 border border-[#E4703A]/50 text-sm text-[#1D2A44]"
        >
          <AlertCircle className="w-4 h-4 text-[#B93818] shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">{serverError}</p>
            <p className="text-xs text-[#1D2A44]/75 mt-1">
              For this demo site, add a valid Web3Forms key in <code>src/config/site.ts</code> or call our desk directly.
            </p>
          </div>
        </div>
      )}

      <div className="pt-2 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2 h-12 px-7 text-sm font-medium bg-[#1D2A44] text-[#FFFFFF] hover:bg-[#1D2A44]/90 disabled:opacity-60 transition-colors whitespace-nowrap"
        >
          <Send className="w-4 h-4" />
          {status === 'submitting' ? 'Sending request…' : 'Send table request'}
        </button>

        <a
          href={SITE_CONFIG.phoneHref}
          className="inline-flex items-center justify-center gap-2 h-12 px-5 text-sm font-medium border border-[#1D2A44]/25 bg-[#FFFFFF] text-[#1D2A44] hover:bg-[#DCEBF5] transition-colors whitespace-nowrap"
        >
          <Phone className="w-4 h-4" />
          Call to book
        </a>

        <a
          href={SITE_CONFIG.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 h-12 px-5 text-sm font-medium border border-[#1D2A44]/25 bg-[#FFFFFF] text-[#1D2A44] hover:bg-[#FBE3D0] transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" />
          Chat with us
        </a>
      </div>
    </form>
  );
}

export function ReservationBand({
  activeTab,
  onTabChange,
  defaultStay,
}: {
  activeTab: 'room' | 'table';
  onTabChange: (tab: 'room' | 'table') => void;
  defaultStay?: string;
}) {
  return (
    <section
      id="reserve"
      className="relative w-full py-20 sm:py-28 px-4 sm:px-8 lg:px-14 overflow-x-clip"
    >
      {/* Full-bleed atmospheric backdrop (unframed) */}
      <div className="absolute inset-0 z-0">
        <ArtPlate id="reserve_bg" />
      </div>

      {/* Subtle flying accents */}
      <FloatingAccent
        speed={-0.18}
        driftX={16}
        className="hidden md:block absolute top-10 left-[6%] w-28 z-[1]"
      >
        <PaperPlaneSvg className="w-full h-full anim-float" />
      </FloatingAccent>
      <FloatingAccent
        speed={0.16}
        className="hidden sm:block absolute bottom-12 right-[6%] w-24 z-[1]"
      >
        <SeagullSvg className="w-full h-full anim-glide" />
      </FloatingAccent>

      <div className="relative z-10 w-full max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <p className="font-script text-3xl sm:text-4xl text-[#E4703A]">Write to the desk</p>
          <h2 className="font-display text-3xl sm:text-5xl text-[#1D2A44] mt-1 tracking-tight">
            Request a stay or a <em className="italic">sunset table</em>
          </h2>
          <p className="text-sm sm:text-base text-[#1D2A44]/75 mt-3 max-w-xl mx-auto">
            Pick your preferred dates below and our front desk will call you personally to confirm
            every detail.
          </p>
        </div>

        <div className="bg-[#FFFFFF]/95 backdrop-blur-sm border border-[#C49A50]/45 shadow-scrapbook p-5 sm:p-8 lg:p-10">
          {/* Room & Table Tabs */}
          <div
            role="tablist"
            aria-label="Reservation request type"
            className="flex items-center gap-2 border-b border-[#1D2A44]/12 mb-6 pb-4"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'room'}
              onClick={() => onTabChange('room')}
              className={`px-6 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === 'room'
                  ? 'bg-[#1D2A44] text-[#FFFFFF]'
                  : 'bg-[#FAF9F6] text-[#1D2A44] hover:bg-[#DCEBF5]'
              }`}
            >
              Room
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'table'}
              onClick={() => onTabChange('table')}
              className={`px-6 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === 'table'
                  ? 'bg-[#1D2A44] text-[#FFFFFF]'
                  : 'bg-[#FAF9F6] text-[#1D2A44] hover:bg-[#DCEBF5]'
              }`}
            >
              Table
            </button>
          </div>

          {activeTab === 'room' ? (
            <RoomBookingForm defaultStay={defaultStay} />
          ) : (
            <TableBookingForm />
          )}
        </div>
      </div>
    </section>
  );
}
