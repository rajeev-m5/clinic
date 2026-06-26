import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  Award,
  Users,
  BadgeCheck,
  Wallet,
  Star,
  Quote,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
  Building2,
} from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import {
  CLINIC,
  SERVICES,
  TESTIMONIALS,
  TRUST_BADGES,
  WHY_CHOOSE_US,
} from "../lib/clinicData";

const TRUST_ICONS = [Award, Users, BadgeCheck, Wallet];
const WHY_ICONS = [Award, Wallet, HeartHandshake, Building2];

export default function Home() {
  useEffect(() => {
    document.title = "Dr. Abhinay Chepuri | Mana Clinics – Diabetologist & Physician in LB Nagar, Hyderabad";
  }, []);

  return (
    <div className="bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(1000px 500px at 85% -10%, rgba(144,224,239,0.55) 0%, rgba(144,224,239,0) 60%), radial-gradient(800px 400px at -10% 110%, rgba(82,183,136,0.18) 0%, rgba(82,183,136,0) 60%), #FFFFFF",
          }}
        />
        <div className="container-clinic pt-12 pb-16 md:pt-20 md:pb-24 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#CAF0F8] text-brand-primary text-xs font-semibold tracking-wide">
              <Sparkles size={14} /> Consultant Physician · Diabetologist
            </span>
            <h1 className="mt-5 font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-brand-ink">
              {CLINIC.doctor}
              <span className="block mt-2 text-brand-primary">{CLINIC.tagline}</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-brand-muted max-w-2xl leading-relaxed">
              {CLINIC.qualifications} · {CLINIC.experienceYears}+ years caring for families across Hyderabad. Evidence-based diabetes, internal medicine and preventive care at <span className="font-semibold text-brand-ink">{CLINIC.clinicName}</span>, LB Nagar.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/book" data-testid="hero-book-btn" className="btn-accent">
                <CalendarCheck size={18} /> Book Appointment
              </Link>
              <Link to="/services" data-testid="hero-services-btn" className="btn-primary-outline">
                View Services <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-brand-muted">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={16} className="text-brand-accent" /> DNB Certified
              </span>
              <span className="inline-flex items-center gap-2">
                <Wallet size={16} className="text-brand-accent" /> Consult from {CLINIC.fee}
              </span>
              <span className="inline-flex items-center gap-2">
                <Users size={16} className="text-brand-accent" /> 1000+ patients treated
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
              <img
                src="https://customer-assets.emergentagent.com/job_mana-clinics-health/artifacts/t2y1o8tv_image.png"
                alt="Dr. Abhinay Chepuri – Consultant Physician & Diabetologist"
                data-testid="hero-doctor-image"
                className="w-full h-[460px] sm:h-[520px] object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/40 via-transparent to-transparent" />
            </div>

            <div className="hidden md:flex absolute -left-6 bottom-8 bg-white rounded-2xl shadow-xl p-4 border border-brand-line items-center gap-3">
              <div className="grid place-items-center w-12 h-12 rounded-xl bg-brand-accent/15 text-brand-accent">
                <BadgeCheck size={22} />
              </div>
              <div>
                <p className="text-sm font-semibold text-brand-ink">DNB – General Medicine</p>
                <p className="text-xs text-brand-muted">National Board, India</p>
              </div>
            </div>

            <div className="hidden md:flex absolute -right-4 top-10 bg-white rounded-2xl shadow-xl p-4 border border-brand-line items-center gap-3">
              <div className="grid place-items-center w-12 h-12 rounded-xl bg-brand-primary/10 text-brand-primary">
                <Award size={22} />
              </div>
              <div>
                <p className="text-sm font-semibold text-brand-ink">12+ Years</p>
                <p className="text-xs text-brand-muted">Clinical Experience</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="container-clinic -mt-6 md:-mt-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 bg-white rounded-2xl border border-brand-line p-4 md:p-6 shadow-[0_10px_40px_-12px_rgba(0,119,182,0.15)]">
          {TRUST_BADGES.map((b, i) => {
            const Icon = TRUST_ICONS[i];
            return (
              <div
                key={b.label}
                data-testid={`trust-badge-${i}`}
                className="flex items-center gap-3 px-2 md:px-4 py-3"
              >
                <div className="grid place-items-center w-11 h-11 rounded-xl bg-[#CAF0F8] text-brand-primary shrink-0">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-lg md:text-xl font-heading font-bold text-brand-ink leading-none">
                    {b.value}
                  </p>
                  <p className="text-xs text-brand-muted mt-1">{b.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="section-pad">
        <div className="container-clinic grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.pexels.com/photos/7088834/pexels-photo-7088834.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=700&w=940"
                alt="Doctor with patient"
                className="w-full h-[420px] object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <span className="eyebrow">About the Doctor</span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-brand-ink leading-[1.1]">
              Care that listens, treatment that works.
            </h2>
            <p className="mt-5 text-brand-muted leading-relaxed">
              {CLINIC.doctor} is a Consultant Physician and Diabetologist with {CLINIC.experienceYears}+ years of clinical experience. He focuses on diabetes management, internal medicine and long-term lifestyle health for patients across Hyderabad.
            </p>
            <p className="mt-3 text-brand-muted leading-relaxed">
              Beyond {CLINIC.clinicName} in LB Nagar, he also consults at {CLINIC.secondaryClinic} — bringing a calm, patient-first approach that has helped over a thousand families take charge of their health.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              {["MBBS – Chalmeda Anand Rao IMS, Karimnagar (2014)", "DNB – General Medicine, NBE India (2020)", "Reg: APMC/FMR/87649", "Practices at Mana Clinics & Seasons Hospital"].map((t) => (
                <div key={t} className="flex items-start gap-2 text-sm text-brand-ink">
                  <BadgeCheck size={18} className="text-brand-accent mt-0.5 shrink-0" />
                  <span>{t}</span>
                </div>
              ))}
            </div>
            <Link to="/about" data-testid="about-preview-cta" className="mt-8 inline-flex items-center gap-2 text-brand-primary font-semibold hover:gap-3 transition-all">
              Read full bio <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="section-pad bg-brand-surface">
        <div className="container-clinic">
          <SectionHeader
            eyebrow="What We Treat"
            title="Comprehensive care, under one roof"
            description="From diabetes and lifestyle conditions to fevers and preventive screenings — get evidence-based care tailored to you."
            testId="services-overview-header"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.slice(0, 6).map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="card-clinic group"
                  data-testid={`service-card-${i}`}
                >
                  <div className="w-12 h-12 grid place-items-center rounded-xl bg-[#CAF0F8] text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-semibold text-brand-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-muted leading-relaxed">
                    {s.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <Link to="/services" data-testid="services-overview-cta" className="btn-primary-outline">
              See all services <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-pad">
        <div className="container-clinic">
          <SectionHeader
            eyebrow="Why Patients Choose Us"
            title="Care you can count on"
            description="Built around what matters most to families — trust, time, and clinical excellence."
            testId="why-choose-us-header"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE_US.map((w, i) => {
              const Icon = WHY_ICONS[i];
              return (
                <motion.div
                  key={w.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="relative card-clinic"
                  data-testid={`why-choose-${i}`}
                >
                  <div className="absolute -top-4 left-6 grid place-items-center w-11 h-11 rounded-xl bg-brand-accent text-white shadow-md">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-6 font-heading text-lg font-semibold text-brand-ink">
                    {w.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-muted leading-relaxed">
                    {w.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-pad bg-brand-surface">
        <div className="container-clinic">
          <SectionHeader
            eyebrow="Patient Stories"
            title="What our patients say"
            description="Real words from families who trust Mana Clinics with their health."
            testId="testimonials-header"
          />
          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="card-clinic relative"
                data-testid={`testimonial-${i}`}
              >
                <Quote size={28} className="text-brand-secondary absolute top-6 right-6" />
                <div className="flex gap-1 text-brand-accent">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} size={16} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="mt-4 text-brand-ink leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 pt-5 border-t border-brand-line">
                  <p className="font-semibold text-brand-ink">{t.name}</p>
                  <p className="text-xs text-brand-muted mt-0.5">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="section-pad">
        <div className="container-clinic">
          <div className="relative overflow-hidden rounded-3xl bg-brand-primary text-white p-8 md:p-14">
            <div
              aria-hidden
              className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-white/10"
            />
            <div
              aria-hidden
              className="absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-brand-accent/30"
            />
            <div className="relative grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-heading text-3xl sm:text-4xl font-bold leading-tight">
                  Ready to take charge of your health?
                </h3>
                <p className="mt-3 text-white/85 max-w-lg">
                  Book a consultation with {CLINIC.doctor} today. Walk-ins welcome at Mana Clinics, LB Nagar.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <Link to="/book" data-testid="cta-band-book-btn" className="btn-accent">
                  Book Appointment <CalendarCheck size={18} />
                </Link>
                <Link to="/contact" data-testid="cta-band-contact-btn" className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-semibold px-7 py-3 rounded-full hover:bg-white hover:text-brand-primary transition-all">
                  Visit Clinic <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
