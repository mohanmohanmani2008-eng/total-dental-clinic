import { useState, useMemo, useEffect } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  Clock,
  ExternalLink,
  Info,
  Lock,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  CLINIC_NAME,
  PREFERRED_TIME_SLOTS,
  TREATMENT_OPTIONS,
  TreatmentName,
  WHATSAPP_DISPLAY,
} from '../data/clinicData';
import { ClinicImage } from '../components/ClinicImage';
import {
  AppointmentFormErrors,
  AppointmentFormState,
  MAX_EMAIL_LENGTH,
  MAX_MESSAGE_LENGTH,
  MAX_MOBILE_LENGTH,
  MAX_NAME_LENGTH,
  buildFormattedWhatsAppMessage,
  buildSafeWhatsAppUrl,
  getMaxBookingIsoDate,
  getTodayIsoDate,
  validateAppointmentForm,
} from '../utils/appointmentSecurity';

interface AppointmentPageProps {
  initialTreatment?: TreatmentName;
  onNavigate: (path: string, hash?: string) => void;
}

export function AppointmentPage({
  initialTreatment,
  onNavigate,
}: AppointmentPageProps) {
  const minDate = useMemo(() => getTodayIsoDate(), []);
  const maxDate = useMemo(() => getMaxBookingIsoDate(), []);

  const [form, setForm] = useState<AppointmentFormState>({
    fullName: '',
    mobile: '',
    email: '',
    treatment: initialTreatment ?? '',
    preferredDate: '',
    preferredTime: '',
    message: '',
  });

  const [errors, setErrors] = useState<AppointmentFormErrors>({});
  const [submittedRequest, setSubmittedRequest] = useState<{
    messageText: string;
    whatsappUrl: string;
  } | null>(null);

  useEffect(() => {
    if (initialTreatment) {
      setForm((prev) => ({ ...prev, treatment: initialTreatment }));
    }
  }, [initialTreatment]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateAppointmentForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const messageText = buildFormattedWhatsAppMessage(form);
    const whatsappUrl = buildSafeWhatsAppUrl(messageText);

    // Hold request only in React memory so patient can review and manually send via WhatsApp
    setSubmittedRequest({ messageText, whatsappUrl });
  };

  const handleFieldChange = (
    field: keyof AppointmentFormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof AppointmentFormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <main className="relative min-h-[calc(100vh-4rem)] bg-[#071529]">
      {/* Attractive dental clinic background image with navy / light-blue scrim */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <ClinicImage
          src="/src/assets/images/gallery_01_treatment_suite.jpg"
          alt="TOTAL DENTAL CLINIC clinical suite background"
          title="TOTAL DENTAL CLINIC"
          loading="eager"
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#071529]/95 via-[#0B1F3A]/88 to-[#0C4A6E]/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Back to Home link */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#BAE6FD] hover:text-white transition-colors py-2 pr-3"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Home
          </a>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Clinic Branding, Guidance & Patient Privacy Notice */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 text-white space-y-6"
          >
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#7DD3FC]">
                {CLINIC_NAME} · Patient Scheduling
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-white leading-[1.1] text-balance">
                BOOK YOUR APPOINTMENT
              </h1>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-md">
                Enter your preferred treatment, date, and time below. You will be able to review the prepared message before choosing to open WhatsApp and send your request.
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#7DD3FC] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    Clinic WhatsApp Desk
                  </p>
                  <p className="text-sm text-slate-200 tabular-nums mt-0.5">
                    {WHATSAPP_DISPLAY}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#7DD3FC] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    Consultation Hours
                  </p>
                  <p className="text-sm text-slate-200 tabular-nums mt-0.5">
                    Monday – Saturday · 09:30 AM – 07:30 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#7DD3FC] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    Confirmation Process
                  </p>
                  <p className="text-sm text-slate-200 mt-0.5">
                    Submitting this form prepares an appointment request only. Our clinic team confirms your exact time slot once you send it via WhatsApp.
                  </p>
                </div>
              </div>
            </div>

            {/* Patient Privacy Notice beside the appointment form */}
            <aside
              aria-label="Patient Privacy Notice"
              className="rounded-2xl bg-white/10 backdrop-blur-md border border-[#7DD3FC]/30 p-6 space-y-2.5"
            >
              <div className="flex items-center gap-2.5">
                <Lock className="w-4 h-4 text-[#7DD3FC] shrink-0" aria-hidden="true" />
                <h2 className="font-display text-sm font-bold text-white">
                  Patient Privacy Notice
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                This website does not store your personal details in browser storage, cookies, analytics, or a server database.
              </p>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Clicking the WhatsApp button shares the details you entered directly with WhatsApp to message {CLINIC_NAME} ({WHATSAPP_DISPLAY}). Please avoid entering sensitive medical history or government ID numbers in the message box.
              </p>
            </aside>
          </motion.div>

          {/* Right Column: Appointment Form & Manual WhatsApp Review Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-2xl border border-[#DCEBFE] shadow-xl p-6 sm:p-8 lg:p-10">
              {submittedRequest ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE]">
                    <Info
                      className="w-5 h-5 text-[#0284C7] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <h2 className="font-display text-base font-bold text-[#0B1F3A]">
                        Review Your Appointment Request — Pending Clinic Confirmation
                      </h2>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        Your appointment has been <strong>requested</strong>, not yet confirmed, and is not saved on this website. Please review the message below and click the button to open WhatsApp and send it to {CLINIC_NAME}.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      WhatsApp Message Preview
                    </p>
                    <pre className="p-4 rounded-xl bg-[#F8FBFF] border border-slate-200 text-xs sm:text-sm text-[#0B1F3A] font-sans whitespace-pre-wrap break-words leading-relaxed">
                      {submittedRequest.messageText}
                    </pre>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    Notice: Clicking the WhatsApp button below opens WhatsApp in a new tab and shares the details above with WhatsApp to message {WHATSAPP_DISPLAY}.
                  </p>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                    <a
                      href={submittedRequest.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#133159] transition-colors text-center"
                    >
                      Open WhatsApp &amp; Send ({WHATSAPP_DISPLAY})
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRequest(null)}
                      className="inline-flex items-center justify-center px-5 py-3.5 min-h-[48px] text-sm font-semibold text-[#0B1F3A] bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg hover:bg-[#DBEAFE] transition-colors"
                    >
                      Edit Request Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
                      Patient &amp; Visit Details
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Required fields are marked with an asterisk (*).
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* 1. Patient Full Name */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="patient-full-name"
                        className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                      >
                        Patient Full Name <span className="text-[#0284C7]">*</span>
                      </label>
                      <div className="relative">
                        <User
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="patient-full-name"
                          type="text"
                          required
                          maxLength={MAX_NAME_LENGTH}
                          autoComplete="name"
                          placeholder="Enter patient's full name"
                          value={form.fullName}
                          onChange={(e) => handleFieldChange('fullName', e.target.value)}
                          aria-invalid={Boolean(errors.fullName)}
                          className={`w-full pl-10 pr-4 py-3 text-sm text-[#0B1F3A] bg-[#F8FBFF] rounded-lg border transition-colors focus:outline-none focus:bg-white ${
                            errors.fullName
                              ? 'border-red-500 focus:border-red-600'
                              : 'border-slate-200 focus:border-[#0284C7]'
                          }`}
                        />
                      </div>
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* 2. Mobile Number */}
                    <div>
                      <label
                        htmlFor="patient-mobile"
                        className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                      >
                        Mobile Number <span className="text-[#0284C7]">*</span>
                      </label>
                      <div className="relative">
                        <Phone
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="patient-mobile"
                          type="tel"
                          required
                          inputMode="tel"
                          maxLength={MAX_MOBILE_LENGTH}
                          autoComplete="tel"
                          placeholder="e.g. +91 98765 43210"
                          value={form.mobile}
                          onChange={(e) => handleFieldChange('mobile', e.target.value)}
                          aria-invalid={Boolean(errors.mobile)}
                          className={`w-full pl-10 pr-4 py-3 text-sm text-[#0B1F3A] bg-[#F8FBFF] rounded-lg border transition-colors focus:outline-none focus:bg-white tabular-nums ${
                            errors.mobile
                              ? 'border-red-500 focus:border-red-600'
                              : 'border-slate-200 focus:border-[#0284C7]'
                          }`}
                        />
                      </div>
                      {errors.mobile && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.mobile}
                        </p>
                      )}
                    </div>

                    {/* 3. Email Address (optional) */}
                    <div>
                      <label
                        htmlFor="patient-email"
                        className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                      >
                        Email Address{' '}
                        <span className="text-xs font-normal text-slate-500">
                          (optional)
                        </span>
                      </label>
                      <div className="relative">
                        <Mail
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="patient-email"
                          type="email"
                          maxLength={MAX_EMAIL_LENGTH}
                          autoComplete="email"
                          placeholder="patient@example.com"
                          value={form.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          className={`w-full pl-10 pr-4 py-3 text-sm text-[#0B1F3A] bg-[#F8FBFF] rounded-lg border transition-colors focus:outline-none focus:bg-white ${
                            errors.email
                              ? 'border-red-500 focus:border-red-600'
                              : 'border-slate-200 focus:border-[#0284C7]'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* 4. Select Treatment */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="treatment-select"
                        className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                      >
                        Select Treatment <span className="text-[#0284C7]">*</span>
                      </label>
                      <select
                        id="treatment-select"
                        required
                        value={form.treatment}
                        onChange={(e) => handleFieldChange('treatment', e.target.value)}
                        aria-invalid={Boolean(errors.treatment)}
                        className={`w-full px-4 py-3 text-sm text-[#0B1F3A] bg-[#F8FBFF] rounded-lg border transition-colors focus:outline-none focus:bg-white ${
                          errors.treatment
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-slate-200 focus:border-[#0284C7]'
                        }`}
                      >
                        <option value="">Choose a dental treatment</option>
                        {TREATMENT_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.treatment && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.treatment}
                        </p>
                      )}
                    </div>

                    {/* 5. Preferred Appointment Date */}
                    <div>
                      <label
                        htmlFor="preferred-date"
                        className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                      >
                        Preferred Appointment Date{' '}
                        <span className="text-[#0284C7]">*</span>
                      </label>
                      <div className="relative">
                        <Calendar
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="preferred-date"
                          type="date"
                          required
                          min={minDate}
                          max={maxDate}
                          value={form.preferredDate}
                          onChange={(e) =>
                            handleFieldChange('preferredDate', e.target.value)
                          }
                          aria-invalid={Boolean(errors.preferredDate)}
                          className={`w-full pl-10 pr-4 py-3 text-sm text-[#0B1F3A] bg-[#F8FBFF] rounded-lg border transition-colors focus:outline-none focus:bg-white tabular-nums ${
                            errors.preferredDate
                              ? 'border-red-500 focus:border-red-600'
                              : 'border-slate-200 focus:border-[#0284C7]'
                          }`}
                        />
                      </div>
                      {errors.preferredDate && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    {/* 6. Preferred Time */}
                    <div>
                      <label
                        htmlFor="preferred-time"
                        className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                      >
                        Preferred Time <span className="text-[#0284C7]">*</span>
                      </label>
                      <div className="relative">
                        <Clock
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <select
                          id="preferred-time"
                          required
                          value={form.preferredTime}
                          onChange={(e) =>
                            handleFieldChange('preferredTime', e.target.value)
                          }
                          aria-invalid={Boolean(errors.preferredTime)}
                          className={`w-full pl-10 pr-4 py-3 text-sm text-[#0B1F3A] bg-[#F8FBFF] rounded-lg border transition-colors focus:outline-none focus:bg-white tabular-nums ${
                            errors.preferredTime
                              ? 'border-red-500 focus:border-red-600'
                              : 'border-slate-200 focus:border-[#0284C7]'
                          }`}
                        >
                          <option value="">Select preferred time</option>
                          {PREFERRED_TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                      {errors.preferredTime && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.preferredTime}
                        </p>
                      )}
                    </div>

                    {/* 7. Additional Message */}
                    <div className="sm:col-span-2">
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="additional-message"
                          className="block text-sm font-semibold text-[#0B1F3A]"
                        >
                          Additional Message{' '}
                          <span className="text-xs font-normal text-slate-500">
                            (optional)
                          </span>
                        </label>
                        <span className="text-xs text-slate-500 tabular-nums">
                          {form.message.length} / {MAX_MESSAGE_LENGTH}
                        </span>
                      </div>
                      <div className="relative">
                        <MessageSquare
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none"
                          aria-hidden="true"
                        />
                        <textarea
                          id="additional-message"
                          rows={3}
                          maxLength={MAX_MESSAGE_LENGTH}
                          placeholder="Share scheduling notes or general questions (avoid sensitive medical history)..."
                          value={form.message}
                          onChange={(e) => handleFieldChange('message', e.target.value)}
                          aria-invalid={Boolean(errors.message)}
                          className={`w-full pl-10 pr-4 py-3 text-sm text-[#0B1F3A] bg-[#F8FBFF] rounded-lg border transition-colors focus:outline-none focus:bg-white ${
                            errors.message
                              ? 'border-red-500 focus:border-red-600'
                              : 'border-slate-200 focus:border-[#0284C7]'
                          }`}
                        />
                      </div>
                      {errors.message && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 space-y-3">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 min-h-[52px] text-sm font-bold tracking-wide text-white bg-[#0B1F3A] rounded-lg hover:bg-[#133159] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                    >
                      CONFIRM APPOINTMENT
                    </button>
                    <p className="text-xs text-center text-slate-500 leading-relaxed">
                      Clicking Confirm Appointment prepares a message preview for WhatsApp ({WHATSAPP_DISPLAY}). You will review and manually send it—final confirmation is provided by the clinic.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
