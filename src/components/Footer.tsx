import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import { CLINIC_NAME, WHATSAPP_DISPLAY } from '../data/clinicData';

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string
  ) => {
    e.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <footer
      id="contact"
      className="bg-[#071529] text-slate-200 border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="font-display text-xl font-extrabold tracking-tight text-white inline-block"
            >
              {CLINIC_NAME}
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Comprehensive preventive, restorative, and cosmetic dentistry delivered in a calm, hygienically controlled clinical environment.
            </p>
            <div className="pt-2">
              <a
                href="/appointment"
                onClick={(e) => handleLink(e, '/appointment')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-white rounded-lg hover:bg-[#EFF6FF] transition-colors whitespace-nowrap"
              >
                Book Appointment
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href="/#treatments"
                  onClick={(e) => handleLink(e, '/', 'treatments')}
                  className="hover:text-white transition-colors"
                >
                  Treatments & Services
                </a>
              </li>
              <li>
                <a
                  href="/#gallery"
                  onClick={(e) => handleLink(e, '/', 'gallery')}
                  className="hover:text-white transition-colors"
                >
                  Clinic Gallery
                </a>
              </li>
              <li>
                <a
                  href="/#care"
                  onClick={(e) => handleLink(e, '/', 'care')}
                  className="hover:text-white transition-colors"
                >
                  Patient Care Standards
                </a>
              </li>
              <li>
                <a
                  href="/appointment"
                  onClick={(e) => handleLink(e, '/appointment')}
                  className="hover:text-white transition-colors"
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Clinic Desk & Hours
            </h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#7DD3FC] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <span className="block text-white font-medium tabular-nums">
                    {WHATSAPP_DISPLAY}
                  </span>
                  <span className="text-xs text-slate-400">
                    WhatsApp Appointment Desk
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#7DD3FC] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <span className="block text-white font-medium tabular-nums">
                    Mon – Sat · 09:30 AM – 07:30 PM
                  </span>
                  <span className="text-xs text-slate-400">
                    Sunday by confirmed appointment
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#7DD3FC] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <span className="block text-white font-medium">
                    TOTAL DENTAL CLINIC
                  </span>
                  <span className="text-xs text-slate-400">
                    Full-spectrum dental & imaging center
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {CLINIC_NAME}. All rights reserved.</p>
          <p>Appointments are subject to clinic schedule confirmation.</p>
        </div>
      </div>
    </footer>
  );
}
