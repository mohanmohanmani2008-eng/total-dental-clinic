import {
  CLINIC_NAME,
  PREFERRED_TIME_SLOTS,
  TREATMENT_OPTIONS,
  WHATSAPP_NUMBER,
} from '../data/clinicData';

export interface AppointmentFormState {
  fullName: string;
  mobile: string;
  email: string;
  treatment: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

export interface AppointmentFormErrors {
  fullName?: string;
  mobile?: string;
  email?: string;
  treatment?: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
}

export const MAX_NAME_LENGTH = 80;
export const MAX_MOBILE_LENGTH = 16;
export const MAX_EMAIL_LENGTH = 120;
export const MAX_MESSAGE_LENGTH = 500;

const ALLOWED_TIME_SLOTS: readonly string[] = PREFERRED_TIME_SLOTS;
const ALLOWED_TREATMENTS: readonly string[] = TREATMENT_OPTIONS;

// Fixed, immutable clinic WhatsApp destination (919629895600)
const FIXED_WHATSAPP_ORIGIN = 'https://wa.me';
const FIXED_CLINIC_NUMBER = Object.freeze({ value: WHATSAPP_NUMBER }).value;

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getMaxBookingIsoDate(): string {
  const max = new Date();
  max.setFullYear(max.getFullYear() + 1);
  const year = max.getFullYear();
  const month = String(max.getMonth() + 1).padStart(2, '0');
  const day = String(max.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function sanitizePlainText(input: string, maxLength: number): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function normalizeIndianMobile(raw: string): string | null {
  const compact = raw.trim().replace(/[\s()-]/g, '');
  if (!/^(?:\+?91|0)?[6-9]\d{9}$/.test(compact)) {
    return null;
  }
  const tenDigits = compact.slice(-10);
  if (/^(\d)\1{9}$/.test(tenDigits)) {
    return null;
  }
  return `+91 ${tenDigits}`;
}

export function isValidIsoCalendarDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return false;
  }
  const [yearStr, monthStr, dayStr] = dateStr.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  const parsed = new Date(year, month - 1, day);
  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
}

export function validateAppointmentForm(
  form: AppointmentFormState
): AppointmentFormErrors {
  const errors: AppointmentFormErrors = {};
  const cleanName = sanitizePlainText(form.fullName, MAX_NAME_LENGTH);

  if (!cleanName || cleanName.length < 2) {
    errors.fullName = 'Please enter the patient full name (at least 2 characters).';
  } else if (!/^[\p{L}\s.'-]{2,80}$/u.test(cleanName)) {
    errors.fullName = 'Name may contain only letters, spaces, periods, hyphens, and apostrophes.';
  } else if (/[<>]/.test(form.fullName)) {
    errors.fullName = 'Invalid characters are not permitted in the name field.';
  }

  const trimmedMobile = form.mobile.trim();
  if (!trimmedMobile) {
    errors.mobile = 'Please enter an Indian mobile number.';
  } else if (!normalizeIndianMobile(trimmedMobile)) {
    errors.mobile =
      'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9 (optional +91).';
  }

  const trimmedEmail = form.email.trim();
  if (trimmedEmail) {
    const emailPattern =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
    if (
      trimmedEmail.length > MAX_EMAIL_LENGTH ||
      trimmedEmail.includes('..') ||
      !emailPattern.test(trimmedEmail)
    ) {
      errors.email = 'Please enter a valid email address or leave blank.';
    }
  }

  if (!form.treatment || !ALLOWED_TREATMENTS.includes(form.treatment)) {
    errors.treatment = 'Please select a valid dental treatment.';
  }

  const minDate = getTodayIsoDate();
  const maxDate = getMaxBookingIsoDate();
  if (!form.preferredDate) {
    errors.preferredDate = 'Please choose a preferred appointment date.';
  } else if (!isValidIsoCalendarDate(form.preferredDate)) {
    errors.preferredDate = 'Please enter a valid calendar date.';
  } else if (form.preferredDate < minDate) {
    errors.preferredDate = 'Past dates cannot be selected. Choose today or an upcoming date.';
  } else if (form.preferredDate > maxDate) {
    errors.preferredDate = 'Please select a date within the next 12 months.';
  }

  if (!form.preferredTime || !ALLOWED_TIME_SLOTS.includes(form.preferredTime)) {
    errors.preferredTime = 'Please choose a valid appointment time slot.';
  }

  if (form.message.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
  } else if (/[<>]/.test(form.message)) {
    errors.message = 'HTML tags (< or >) are not permitted in the message.';
  }

  return errors;
}

export function buildFormattedWhatsAppMessage(form: AppointmentFormState): string {
  const safeName = sanitizePlainText(form.fullName, MAX_NAME_LENGTH);
  const normalizedMobile =
    normalizeIndianMobile(form.mobile) ||
    sanitizePlainText(form.mobile, MAX_MOBILE_LENGTH);
  const safeEmail = sanitizePlainText(form.email, MAX_EMAIL_LENGTH);
  const safeTreatment = ALLOWED_TREATMENTS.includes(form.treatment)
    ? form.treatment
    : 'General Consultation';
  const safeTime = ALLOWED_TIME_SLOTS.includes(form.preferredTime)
    ? form.preferredTime
    : '';
  const safeMessage = sanitizePlainText(form.message, MAX_MESSAGE_LENGTH);

  const formattedDate = isValidIsoCalendarDate(form.preferredDate)
    ? new Date(`${form.preferredDate}T00:00:00`).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '';

  return [
    'NEW APPOINTMENT REQUEST',
    `Clinic: ${CLINIC_NAME}`,
    `Patient Name: ${safeName}`,
    `Mobile Number: ${normalizedMobile}`,
    `Email: ${safeEmail || 'Not provided'}`,
    `Treatment: ${safeTreatment}`,
    `Preferred Date: ${formattedDate}`,
    `Preferred Time: ${safeTime}`,
    `Additional Message: ${safeMessage || 'None'}`,
  ].join('\n');
}

export function buildSafeWhatsAppUrl(messageText: string): string {
  const encodedMessage = encodeURIComponent(messageText);
  const rawUrl = `${FIXED_WHATSAPP_ORIGIN}/${FIXED_CLINIC_NUMBER}?text=${encodedMessage}`;
  const parsed = new URL(rawUrl);

  if (
    parsed.protocol !== 'https:' ||
    parsed.hostname !== 'wa.me' ||
    parsed.pathname !== `/${FIXED_CLINIC_NUMBER}`
  ) {
    throw new Error('Blocked unexpected WhatsApp destination URL.');
  }

  return rawUrl;
}
