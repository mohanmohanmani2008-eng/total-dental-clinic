import { ArrowRight, CalendarCheck, CheckCircle2, Microscope, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { TREATMENTS, TreatmentName } from '../data/clinicData';
import { ClinicImage } from '../components/ClinicImage';
import { ClinicGallery } from '../components/ClinicGallery';

interface HomePageProps {
  onNavigate: (path: string, hash?: string, treatment?: TreatmentName) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const handleBookClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    treatment?: TreatmentName
  ) => {
    e.preventDefault();
    onNavigate('/appointment', undefined, treatment);
  };

  return (
    <main>
      {/* Hero Section with Full-Bleed Dental Clinic Background Image */}
      <section className="relative bg-[#071529] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <ClinicImage
            src="/src/assets/images/gallery_01_treatment_suite.jpg"
            alt="Modern dental clinic treatment suite at TOTAL DENTAL CLINIC with navy ergonomic chair and natural daylight"
            title="TOTAL DENTAL CLINIC"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071529]/92 via-[#0B1F3A]/78 to-[#0B1F3A]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071529]/70 via-transparent to-[#071529]/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mx-auto text-center space-y-6"
          >
            <div className="flex items-center justify-center gap-2.5 text-xs font-semibold tracking-wider uppercase text-[#7DD3FC]">
              <span>TOTAL DENTAL CLINIC</span>
              <span aria-hidden="true">·</span>
              <span>Comprehensive Dental Care</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.08] text-balance">
              Precision Dentistry Built Around Patient Comfort
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl mx-auto">
              From routine preventive cleanings and 3D digital diagnostics to root canal therapy, implants, and smile alignment, every visit is planned with clinical clarity and gentle care.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href="/appointment"
                onClick={(e) => handleBookClick(e)}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] text-sm font-semibold text-[#0B1F3A] bg-white rounded-lg hover:bg-[#EFF6FF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
              >
                <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                Book Appointment
              </a>

              <a
                href="#treatments"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/', 'treatments');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-3.5 min-h-[48px] text-sm font-semibold text-white hover:text-[#BAE6FD] transition-colors whitespace-nowrap shrink-0"
              >
                Explore Treatments
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4-column clinic capability strip below Hero */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-1.5">
              <p className="font-display text-sm font-bold text-[#0B1F3A] tabular-nums">
                01. Preventive & Restorative
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Complete dental services covering cleanings, endodontics, implants, and orthodontics.
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="font-display text-sm font-bold text-[#0B1F3A] tabular-nums">
                02. 3D Digital Diagnostics
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                In-house CBCT imaging and optical intraoral scanning for accurate treatment planning.
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="font-display text-sm font-bold text-[#0B1F3A] tabular-nums">
                03. Strict Sterilization
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Dedicated autoclave sterilization center maintaining hospital-grade instrument hygiene.
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="font-display text-sm font-bold text-[#0B1F3A] tabular-nums">
                04. Direct WhatsApp Desk
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Request preferred dates and times online for rapid clinic confirmation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Treatments & Services Section (Zero Pricing) */}
      <section id="treatments" className="py-20 sm:py-24 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#0284C7]">
                Clinical Specialties · Comprehensive Care
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] text-balance">
                Dedicated Treatments for Every Stage of Oral Health
              </h2>
            </div>
            <a
              href="/appointment"
              onClick={(e) => handleBookClick(e)}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1F3A] bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg hover:bg-[#DBEAFE] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              Book Appointment
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TREATMENTS.map((treatment) => (
              <div
                key={treatment.index}
                className="flex flex-col justify-between p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#93C5FD] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="font-semibold text-[#0284C7] tabular-nums">
                      {treatment.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{treatment.category}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                    {treatment.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {treatment.summary}
                  </p>
                </div>

                <div className="pt-5 mt-6 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    {treatment.focus}
                  </span>
                  <a
                    href={`/appointment?treatment=${encodeURIComponent(treatment.name)}`}
                    onClick={(e) => handleBookClick(e, treatment.name)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1F3A] hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0"
                  >
                    Book
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Gallery — Exactly 10 Photos */}
      <ClinicGallery />

      {/* Patient Care & Clinical Standards Section */}
      <section id="care" className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="relative h-80 sm:h-[420px] lg:h-full rounded-2xl overflow-hidden border border-slate-200 bg-[#EFF6FF]">
                <ClinicImage
                  src="/src/assets/images/gallery_04_consultation_suite.jpg"
                  alt="Dentist consulting with smiling patient over 3D dental imaging at TOTAL DENTAL CLINIC"
                  title="Patient Consultation"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#0284C7]">
                  Our Approach · Patient-First Standards
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] text-balance">
                  Clear Diagnosis Before Every Procedure
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  We believe great dental care begins with listening. Every patient receives an unhurried consultation with visual scan walkthroughs so you understand your oral health completely before deciding on treatment.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F4F9FF] border border-[#DCEBFE]">
                  <Microscope className="w-5 h-5 text-[#0284C7] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#0B1F3A]">
                      Chairside 3D Scan Walkthroughs
                    </h3>
                    <p className="text-sm text-slate-600 mt-0.5">
                      Digital radiographs and optical scans are reviewed directly on-screen with you during consultation.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F4F9FF] border border-[#DCEBFE]">
                  <ShieldCheck className="w-5 h-5 text-[#0284C7] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#0B1F3A]">
                      Multi-Stage Autoclave Sterilization
                    </h3>
                    <p className="text-sm text-slate-600 mt-0.5">
                      Every instrument set is ultrasonically cleaned, sealed, and autoclaved in our central hygiene suite.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F4F9FF] border border-[#DCEBFE]">
                  <Sparkles className="w-5 h-5 text-[#0284C7] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#0B1F3A]">
                      Gentle Comfort Protocols
                    </h3>
                    <p className="text-sm text-slate-600 mt-0.5">
                      Quiet operatories, ergonomic seating, and careful pain-minimizing clinical techniques for anxious patients.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="/appointment"
                  onClick={(e) => handleBookClick(e)}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] text-sm font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#133159] transition-colors whitespace-nowrap"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  Book Appointment
                </a>
                <span className="text-xs text-slate-500">
                  Direct clinic scheduling via WhatsApp
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
