import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GraduationCap, BadgeCheck, Award, Building2, ArrowRight, Stethoscope } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { CLINIC } from "../lib/clinicData";

export default function About() {
  useEffect(() => {
    document.title = "About Dr. Abhinay Chepuri | Diabetologist & Physician | Mana Clinics";
  }, []);

  return (
    <div>
      {/* PAGE HEAD */}
      <section className="bg-brand-surface">
        <div className="container-clinic py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <span className="eyebrow">About</span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-brand-ink leading-[1.05]">
              Meet <span className="text-brand-primary">Dr. Abhinay Chepuri</span>
            </h1>
            <p className="mt-5 text-lg text-brand-muted leading-relaxed">
              A Consultant Physician and Diabetologist devoted to bringing accessible, evidence-based internal medicine to families in Hyderabad.
            </p>
          </motion.div>
        </div>
      </section>

      {/* BIO */}
      <section className="section-pad">
        <div className="container-clinic grid lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl bg-brand-surface aspect-[4/5] border border-brand-line">
              <img
                src="https://images.pexels.com/photos/19438563/pexels-photo-19438563.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=720"
                alt="Dr. Abhinay Chepuri"
                data-testid="about-doctor-image"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-brand-primary/85 to-transparent p-6 text-white">
                <p className="font-heading text-xl font-semibold">{CLINIC.doctor}</p>
                <p className="text-sm text-white/85">{CLINIC.qualifications}</p>
                <p className="text-xs mt-1 text-white/75">Consultant Physician · Diabetologist</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-ink leading-tight">
              12+ years of dedicated clinical practice
            </h2>
            <div className="mt-5 space-y-4 text-brand-muted leading-relaxed">
              <p>
                Dr. Abhinay Chepuri is a Consultant Physician with a postgraduate specialisation (DNB) in General Medicine from the National Board of Examinations, India. He has built his practice around what most patients quietly hope for — a doctor who listens fully, explains clearly and treats the cause, not just the symptom.
              </p>
              <p>
                As a diabetologist, Dr. Abhinay works closely with patients to bring sugar levels under control through structured, sustainable plans — often reducing the dependence on heavy medication over time. He also handles a wide spectrum of internal medicine cases including fevers, jaundice, gout, IBS, piles and preventive health screenings.
              </p>
              <p>
                He currently practices at <span className="font-semibold text-brand-ink">{CLINIC.clinicName}</span> in LB Nagar and also consults at <span className="font-semibold text-brand-ink">{CLINIC.secondaryClinic}</span>.
              </p>
            </div>

            <div className="mt-10 grid sm:grid-cols-2 gap-4">
              {[
                { icon: GraduationCap, title: "MBBS", sub: "Chalmeda Anand Rao Institute of Medical Sciences, Karimnagar (2014)" },
                { icon: Award, title: "DNB – General Medicine", sub: "National Board of Examinations, India (2020)" },
                { icon: BadgeCheck, title: "Medical Council Registration", sub: CLINIC.registration },
                { icon: Building2, title: "Hospitals & Clinics", sub: `${CLINIC.clinicName}, LB Nagar · ${CLINIC.secondaryClinic}` },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    data-testid={`about-credential-${i}`}
                    className="card-clinic !p-5 flex gap-3 items-start"
                  >
                    <div className="grid place-items-center w-11 h-11 rounded-xl bg-[#CAF0F8] text-brand-primary shrink-0">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-brand-ink leading-snug">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm text-brand-muted leading-relaxed">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/book" data-testid="about-book-cta" className="btn-accent">
                Book Appointment <ArrowRight size={18} />
              </Link>
              <Link to="/services" data-testid="about-services-cta" className="btn-primary-outline">
                <Stethoscope size={18} /> View Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="section-pad bg-brand-surface">
        <div className="container-clinic">
          <SectionHeader
            eyebrow="Our Philosophy"
            title="Trusted care, healthier lives."
            description="We believe medicine works best when it is patient, honest and personal."
            testId="about-philosophy-header"
          />
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { t: "Listen first", d: "Every consultation begins with understanding your symptoms, lifestyle and concerns — fully." },
              { t: "Treat the root cause", d: "Plans are built around the underlying cause, not just suppression of symptoms." },
              { t: "Walk with you", d: "From diagnosis to recovery, we follow up and adjust care as your body responds." },
            ].map((p, i) => (
              <div key={p.t} data-testid={`philosophy-${i}`} className="card-clinic">
                <span className="inline-grid place-items-center w-10 h-10 rounded-full bg-brand-primary text-white font-heading font-bold">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold text-brand-ink">{p.t}</h3>
                <p className="mt-2 text-sm text-brand-muted leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
