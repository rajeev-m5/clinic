import { Link } from "react-router-dom";
import { Stethoscope, MapPin, Phone, Mail, Clock } from "lucide-react";
import { CLINIC } from "../lib/clinicData";

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="bg-brand-primary text-white mt-20">
      <div className="container-clinic py-14 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="grid place-items-center w-10 h-10 rounded-xl bg-white/15 backdrop-blur">
              <Stethoscope size={20} />
            </span>
            <div>
              <p className="font-heading font-bold text-lg">Mana Clinics</p>
              <p className="text-xs uppercase tracking-widest text-white/70">
                {CLINIC.doctor}
              </p>
            </div>
          </div>
          <p className="text-white/80 text-sm leading-relaxed">
            Trusted, evidence-based care from a Consultant Physician and Diabetologist with 12+ years of clinical experience in Hyderabad.
          </p>
        </div>

        <div>
          <p className="font-heading font-semibold mb-4 text-base">Quick Links</p>
          <ul className="space-y-2 text-sm text-white/80">
            <li><Link data-testid="footer-link-home" to="/" className="hover:text-white">Home</Link></li>
            <li><Link data-testid="footer-link-about" to="/about" className="hover:text-white">About</Link></li>
            <li><Link data-testid="footer-link-services" to="/services" className="hover:text-white">Services</Link></li>
            <li><Link data-testid="footer-link-book" to="/book" className="hover:text-white">Book Appointment</Link></li>
            <li><Link data-testid="footer-link-contact" to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-heading font-semibold mb-4 text-base">Contact</p>
          <ul className="space-y-3 text-sm text-white/85">
            <li className="flex gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0" />
              <span>{CLINIC.address}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone size={16} className="mt-0.5 shrink-0" />
              <a data-testid="footer-phone" href={`tel:+${CLINIC.phoneRaw}`} className="hover:text-white">
                {CLINIC.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Mail size={16} className="mt-0.5 shrink-0" />
              <a data-testid="footer-email" href={`mailto:${CLINIC.email}`} className="hover:text-white">
                {CLINIC.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-heading font-semibold mb-4 text-base">Clinic Hours</p>
          <div className="flex gap-2.5 text-sm text-white/85">
            <Clock size={16} className="mt-0.5 shrink-0" />
            <div>
              <p>Mon – Sat</p>
              <p>9:00 AM – 1:00 PM</p>
              <p>5:00 PM – 9:00 PM</p>
              <p className="mt-2 text-white/60">Sunday: Closed</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-clinic py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
          <p data-testid="footer-copyright">© 2025 Dr. Abhinay Chepuri. All Rights Reserved.</p>
          <p>Reg: {CLINIC.registration}</p>
        </div>
      </div>
    </footer>
  );
}
