import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarCheck, Clock, MapPin, Phone, MessageCircle } from "lucide-react";
import { CLINIC, buildWhatsAppLink } from "../lib/clinicData";

const initial = {
  name: "",
  phone: "",
  email: "",
  datetime: "",
  reason: "",
};

export default function BookAppointment() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = "Book Appointment | Dr. Abhinay Chepuri | Mana Clinics, LB Nagar";
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your full name";
    if (!form.phone.trim()) e.phone = "Please enter a phone number";
    else if (!/^[+\d\s-]{7,}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number";
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = "Enter a valid email";
    if (!form.datetime.trim()) e.datetime = "Please choose a preferred date & time";
    if (!form.reason.trim()) e.reason = "Please share your symptoms or reason";
    return e;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const msg = [
      `*New Appointment Request – Mana Clinics*`,
      `*Name:* ${form.name}`,
      `*Phone:* ${form.phone}`,
      form.email ? `*Email:* ${form.email}` : null,
      `*Preferred Date/Time:* ${form.datetime}`,
      `*Reason / Symptoms:* ${form.reason}`,
    ]
      .filter(Boolean)
      .join("\n");

    setSubmitted(true);
    window.open(buildWhatsAppLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <div>
      {/* HEAD */}
      <section className="bg-brand-surface">
        <div className="container-clinic py-16 md:py-20 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="eyebrow">Book Appointment</span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-brand-ink leading-[1.05]">
              Schedule a <span className="text-brand-primary">consultation</span>
            </h1>
            <p className="mt-5 text-lg text-brand-muted leading-relaxed">
              Share a few quick details and we&apos;ll confirm your slot on WhatsApp. Consultations start at {CLINIC.fee}.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-clinic grid lg:grid-cols-12 gap-10">
          {/* FORM */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 card-clinic !p-6 md:!p-10"
          >
            <h2 className="font-heading text-2xl font-semibold text-brand-ink">Appointment Details</h2>
            <p className="mt-1 text-sm text-brand-muted">
              On submit, your details open in WhatsApp ready to send to the clinic.
            </p>

            <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5" data-testid="appointment-form">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-brand-ink mb-1.5">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  data-testid="form-input-name"
                  className="input-clinic"
                  placeholder="Eg. Ramesh Kumar"
                />
                {errors.name && <p data-testid="form-error-name" className="text-xs text-red-500 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-ink mb-1.5">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={onChange}
                  data-testid="form-input-phone"
                  className="input-clinic"
                  placeholder="+91 98XXXXXXXX"
                />
                {errors.phone && <p data-testid="form-error-phone" className="text-xs text-red-500 mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-ink mb-1.5">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  data-testid="form-input-email"
                  className="input-clinic"
                  placeholder="name@email.com"
                />
                {errors.email && <p data-testid="form-error-email" className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-brand-ink mb-1.5">Preferred Date & Time *</label>
                <input
                  type="datetime-local"
                  name="datetime"
                  value={form.datetime}
                  onChange={onChange}
                  data-testid="form-input-datetime"
                  className="input-clinic"
                />
                {errors.datetime && <p data-testid="form-error-datetime" className="text-xs text-red-500 mt-1">{errors.datetime}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-brand-ink mb-1.5">Reason for Visit / Symptoms *</label>
                <textarea
                  name="reason"
                  rows={4}
                  value={form.reason}
                  onChange={onChange}
                  data-testid="form-input-reason"
                  className="input-clinic resize-none"
                  placeholder="Briefly describe your symptoms or what you'd like to consult about…"
                />
                {errors.reason && <p data-testid="form-error-reason" className="text-xs text-red-500 mt-1">{errors.reason}</p>}
              </div>

              <div className="sm:col-span-2 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between pt-2">
                <button type="submit" data-testid="form-submit-btn" className="btn-accent">
                  <MessageCircle size={18} /> Send via WhatsApp
                </button>
                {submitted && (
                  <p data-testid="form-success-message" className="text-sm text-brand-accent-dark font-medium">
                    Opening WhatsApp… we&apos;ll respond shortly.
                  </p>
                )}
              </div>
            </form>
          </motion.div>

          {/* INFO */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="card-clinic">
              <div className="flex items-center gap-3">
                <div className="grid place-items-center w-11 h-11 rounded-xl bg-brand-accent/15 text-brand-accent">
                  <Clock size={20} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-brand-ink">Clinic Timings</h3>
              </div>
              <p data-testid="clinic-timings" className="mt-4 text-brand-ink font-medium">{CLINIC.timings}</p>
              <p className="mt-1 text-sm text-brand-muted">Sunday: Closed</p>
            </div>

            <div className="card-clinic">
              <div className="flex items-center gap-3">
                <div className="grid place-items-center w-11 h-11 rounded-xl bg-brand-primary/10 text-brand-primary">
                  <MapPin size={20} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-brand-ink">Clinic Address</h3>
              </div>
              <p className="mt-4 text-sm text-brand-muted leading-relaxed">{CLINIC.address}</p>
              <p className="mt-2 text-sm text-brand-muted">Also at: {CLINIC.secondaryClinic}</p>
            </div>

            <div className="card-clinic">
              <div className="flex items-center gap-3">
                <div className="grid place-items-center w-11 h-11 rounded-xl bg-[#CAF0F8] text-brand-primary">
                  <Phone size={20} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-brand-ink">Need help booking?</h3>
              </div>
              <p className="mt-4 text-sm text-brand-muted">Call or WhatsApp us directly.</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={`tel:+${CLINIC.phoneRaw}`}
                  data-testid="book-call-cta"
                  className="btn-primary-outline !py-2.5 !px-5 text-sm"
                >
                  <Phone size={16} /> Call
                </a>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="book-whatsapp-cta"
                  className="btn-accent !py-2.5 !px-5 text-sm"
                >
                  <MessageCircle size={16} /> WhatsApp
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      </section>
    </div>
  );
}
