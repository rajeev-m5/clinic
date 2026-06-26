import { useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation } from "lucide-react";
import { CLINIC, buildWhatsAppLink } from "../lib/clinicData";

export default function Contact() {
  useEffect(() => {
    document.title = "Contact | Mana Clinics, LB Nagar – Dr. Abhinay Chepuri";
  }, []);

  const { lat, lng } = CLINIC.coords;
  const mapEmbed = `https://www.google.com/maps?q=${lat},${lng}&hl=en&z=16&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

  return (
    <div>
      {/* HEAD */}
      <section className="bg-brand-surface">
        <div className="container-clinic py-16 md:py-20 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="eyebrow">Contact</span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-brand-ink leading-[1.05]">
              We&apos;re <span className="text-brand-primary">here to help</span>
            </h1>
            <p className="mt-5 text-lg text-brand-muted leading-relaxed">
              Reach out for appointments, prescriptions or any health questions. Mana Clinics is open six days a week.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-clinic grid lg:grid-cols-12 gap-8">
          {/* CONTACT CARDS */}
          <div className="lg:col-span-5 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="card-clinic"
              data-testid="contact-card-address"
            >
              <div className="flex items-center gap-3">
                <div className="grid place-items-center w-11 h-11 rounded-xl bg-[#CAF0F8] text-brand-primary">
                  <MapPin size={20} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-brand-ink">Clinic Address</h3>
              </div>
              <p className="mt-4 text-brand-ink leading-relaxed">{CLINIC.address}</p>
              <p className="mt-2 text-sm text-brand-muted">Also consulting at: {CLINIC.secondaryClinic}</p>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-directions-link"
                className="mt-4 inline-flex items-center gap-2 text-brand-primary font-semibold text-sm hover:gap-3 transition-all"
              >
                <Navigation size={16} /> Get Directions
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="card-clinic"
              data-testid="contact-card-phone"
            >
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:+${CLINIC.phoneRaw}`}
                  data-testid="contact-call-link"
                  className="flex flex-col gap-2 p-4 rounded-xl bg-brand-surface hover:bg-[#CAF0F8] transition-colors"
                >
                  <Phone size={20} className="text-brand-primary" />
                  <span className="text-xs text-brand-muted">Call</span>
                  <span className="font-semibold text-brand-ink text-sm">{CLINIC.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${CLINIC.email}`}
                  data-testid="contact-email-link"
                  className="flex flex-col gap-2 p-4 rounded-xl bg-brand-surface hover:bg-[#CAF0F8] transition-colors"
                >
                  <Mail size={20} className="text-brand-primary" />
                  <span className="text-xs text-brand-muted">Email</span>
                  <span className="font-semibold text-brand-ink text-sm break-all">{CLINIC.email}</span>
                </a>
              </div>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-whatsapp-btn"
                className="btn-accent mt-4 w-full"
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="card-clinic"
              data-testid="contact-card-hours"
            >
              <div className="flex items-center gap-3">
                <div className="grid place-items-center w-11 h-11 rounded-xl bg-brand-accent/15 text-brand-accent">
                  <Clock size={20} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-brand-ink">Clinic Hours</h3>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
                <span className="text-brand-muted">Mon – Sat</span>
                <span className="text-brand-ink font-medium">9 AM – 1 PM</span>
                <span className="text-brand-muted"></span>
                <span className="text-brand-ink font-medium">5 PM – 9 PM</span>
                <span className="text-brand-muted">Sunday</span>
                <span className="text-brand-ink font-medium">Closed</span>
              </div>
            </motion.div>
          </div>

          {/* MAP */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl overflow-hidden border border-brand-line shadow-lg h-full min-h-[480px] bg-white">
              <iframe
                title="Mana Clinics location"
                data-testid="contact-google-map"
                src={mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 480 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
