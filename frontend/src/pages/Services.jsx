import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { SERVICES } from "../lib/clinicData";

export default function Services() {
  useEffect(() => {
    document.title = "Services | Mana Clinics – Diabetes, Internal Medicine & Preventive Care";
  }, []);

  return (
    <div>
      {/* HEAD */}
      <section className="bg-brand-surface">
        <div className="container-clinic py-16 md:py-20 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="eyebrow">Our Services</span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-brand-ink leading-[1.05]">
              Care for every <span className="text-brand-primary">stage of life</span>
            </h1>
            <p className="mt-5 text-lg text-brand-muted leading-relaxed">
              Mana Clinics offers a wide spectrum of internal medicine, diabetology and preventive care — all under the personal attention of Dr. Abhinay Chepuri.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="section-pad">
        <div className="container-clinic">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
                  className="card-clinic group flex flex-col"
                  data-testid={`services-page-card-${i}`}
                >
                  <div className="w-14 h-14 grid place-items-center rounded-2xl bg-[#CAF0F8] text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                    <Icon size={26} />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-semibold text-brand-ink">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-sm text-brand-accent font-medium">{s.short}</p>
                  <p className="mt-3 text-sm text-brand-muted leading-relaxed flex-1">
                    {s.desc}
                  </p>
                  <Link
                    to="/book"
                    data-testid={`services-page-book-${i}`}
                    className="mt-6 inline-flex items-center gap-2 text-brand-primary font-semibold text-sm hover:gap-3 transition-all"
                  >
                    Book consultation <ArrowRight size={16} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="container-clinic">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#CAF0F8] to-[#90E0EF] p-8 md:p-12 border border-brand-line">
            <SectionHeader
              center={false}
              eyebrow="Need to consult?"
              title="Not sure which service fits your symptoms?"
              description="Just share your symptoms — Dr. Abhinay will guide you to the right care plan in one quick consultation."
              testId="services-cta-header"
            />
            <div className="flex flex-wrap gap-3">
              <Link to="/book" data-testid="services-cta-book" className="btn-accent">
                <CalendarCheck size={18} /> Book Appointment
              </Link>
              <Link to="/contact" data-testid="services-cta-contact" className="btn-primary">
                Contact Clinic
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
