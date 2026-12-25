import type { Stay } from '../data/resort';

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getTodayISO(referenceDate: Date = new Date()): string {
  const y = referenceDate.getFullYear();
  const m = String(referenceDate.getMonth() + 1).padStart(2, '0');
  const d = String(referenceDate.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysISO(dateISO: string, days: number): string {
  const [y, m, d] = dateISO.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, (d || 1) + days);
  return getTodayISO(dt);
}

export function isPastDate(dateISO: string, todayISO: string = getTodayISO()): boolean {
  if (!dateISO || !/^\d{4}-\d{2}-\d{2}$/.test(dateISO)) return false;
  return dateISO < todayISO;
}

export function buildPexelsSrcSet(baseUrl: string, widths: number[] = [640, 960, 1280, 1600]): string {
  if (!baseUrl.includes('images.pexels.com')) return '';
  return widths
    .map((w) => {
      const updated = baseUrl.includes('w=')
        ? baseUrl.replace(/w=\d+/, `w=${w}`)
        : `${baseUrl}${baseUrl.includes('?') ? '&' : '?'}w=${w}`;
      return `${updated} ${w}w`;
    })
    .join(', ');
}

export function buildPexelsUrl(baseUrl: string, width: number): string {
  if (!baseUrl.includes('images.pexels.com')) return baseUrl;
  return baseUrl.includes('w=')
    ? baseUrl.replace(/w=\d+/, `w=${width}`)
    : `${baseUrl}${baseUrl.includes('?') ? '&' : '?'}w=${width}`;
}

export interface StayFilterCriteria {
  minGuests: number;
  maxPrice: number;
}

export function filterStays(stays: Stay[], criteria: StayFilterCriteria): Stay[] {
  return stays.filter(
    (stay) => stay.maxGuests >= criteria.minGuests && stay.pricePerNight <= criteria.maxPrice,
  );
}

export interface RoomBookingInput {
  checkIn: string;
  checkOut: string;
  guests: string;
  stayName: string;
  name: string;
  phone: string;
  email: string;
  note?: string;
  botcheck?: string;
}

export interface TableBookingInput {
  date: string;
  time: string;
  guests: string;
  name: string;
  phone: string;
  note?: string;
  botcheck?: string;
}

export type ValidationErrors<T extends string> = Partial<Record<T, string>>;

function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function validateRoomBooking(
  input: RoomBookingInput,
  todayISO: string = getTodayISO(),
): ValidationErrors<keyof RoomBookingInput> {
  const errors: ValidationErrors<keyof RoomBookingInput> = {};

  if (!input.checkIn) {
    errors.checkIn = 'Please choose a check-in date.';
  } else if (isPastDate(input.checkIn, todayISO)) {
    errors.checkIn = 'Check-in date cannot be in the past.';
  }

  if (!input.checkOut) {
    errors.checkOut = 'Please choose a check-out date.';
  } else if (isPastDate(input.checkOut, todayISO)) {
    errors.checkOut = 'Check-out date cannot be in the past.';
  } else if (input.checkIn && input.checkOut <= input.checkIn) {
    errors.checkOut = 'Check-out must be after check-in.';
  }

  const guestsNum = Number(input.guests);
  if (!Number.isFinite(guestsNum) || guestsNum < 1 || guestsNum > 10) {
    errors.guests = 'Please select between 1 and 10 guests.';
  }

  if (!input.stayName.trim()) {
    errors.stayName = 'Please select a preferred stay.';
  }

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (!isValidPhone(input.phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  return errors;
}

export function validateTableBooking(
  input: TableBookingInput,
  todayISO: string = getTodayISO(),
): ValidationErrors<keyof TableBookingInput> {
  const errors: ValidationErrors<keyof TableBookingInput> = {};

  if (!input.date) {
    errors.date = 'Please choose a dining date.';
  } else if (isPastDate(input.date, todayISO)) {
    errors.date = 'Dining date cannot be in the past.';
  }

  if (!input.time.trim()) {
    errors.time = 'Please choose a seating time.';
  }

  const guestsNum = Number(input.guests);
  if (!Number.isFinite(guestsNum) || guestsNum < 1 || guestsNum > 14) {
    errors.guests = 'Please select between 1 and 14 guests.';
  }

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!isValidPhone(input.phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }

  return errors;
}

export function buildWeb3FormsPayload(
  type: 'room' | 'table',
  accessKey: string,
  data: RoomBookingInput | TableBookingInput,
): Record<string, string> {
  const base: Record<string, string> = {
    access_key: accessKey,
    from_name: 'Saltwind Resort & Kitchen Website',
    botcheck: data.botcheck ?? '',
  };

  if (type === 'room') {
    const room = data as RoomBookingInput;
    return {
      ...base,
      subject: `Room request — ${room.stayName} (${room.checkIn} to ${room.checkOut})`,
      request_type: 'Room booking request',
      stay: room.stayName,
      check_in: room.checkIn,
      check_out: room.checkOut,
      guests: room.guests,
      name: room.name.trim(),
      phone: room.phone.trim(),
      email: room.email.trim(),
      note: (room.note ?? '').trim(),
    };
  }

  const table = data as TableBookingInput;
  return {
    ...base,
    subject: `Table request — ${table.guests} guests on ${table.date} at ${table.time}`,
    request_type: 'Table booking request',
    date: table.date,
    time: table.time,
    guests: table.guests,
    name: table.name.trim(),
    phone: table.phone.trim(),
    note: (table.note ?? '').trim(),
  };
}
