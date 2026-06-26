import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, Stethoscope, Phone } from "lucide-react";
import { CLINIC } from "../lib/clinicData";

const links = [
  { to: "/", label: "Home", testId: "nav-link-home" },
  { to: "/about", label: "About", testId: "nav-link-about" },
  { to: "/services", label: "Services", testId: "nav-link-services" },
  { to: "/book", label: "Book Appointment", testId: "nav-link-book" },
  { to: "/contact", label: "Contact", testId: "nav-link-contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-brand-line shadow-sm"
          : "bg-white/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="container-clinic flex items-center justify-between h-16 md:h-20">
        <Link
          to="/"
          data-testid="navbar-logo"
          className="flex items-center gap-2.5 group"
        >
          <span className="grid place-items-center w-10 h-10 rounded-xl bg-brand-primary text-white shadow-md group-hover:scale-105 transition-transform">
            <Stethoscope size={20} strokeWidth={2.4} />
          </span>
          <span className="leading-tight">
            <span className="block font-heading font-bold text-brand-primary text-lg">
              Mana Clinics
            </span>
            <span className="hidden sm:block text-[11px] uppercase tracking-widest text-brand-muted font-medium">
              Dr. Abhinay Chepuri
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              data-testid={l.testId}
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  isActive
                    ? "text-brand-primary bg-[#CAF0F8]/60"
                    : "text-brand-muted hover:text-brand-primary hover:bg-brand-surface"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:+${CLINIC.phoneRaw}`}
            data-testid="navbar-call-link"
            className="flex items-center gap-2 text-sm font-medium text-brand-primary hover:text-brand-primary-dark"
          >
            <Phone size={16} /> {CLINIC.phoneDisplay}
          </a>
          <Link to="/book" data-testid="navbar-book-cta" className="btn-accent !py-2.5 !px-5 text-sm">
            Book Appointment
          </Link>
        </div>

        <button
          data-testid="navbar-mobile-toggle"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 rounded-lg text-brand-primary hover:bg-brand-surface"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div data-testid="mobile-menu" className="lg:hidden border-t border-brand-line bg-white">
          <div className="container-clinic py-4 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                data-testid={`mobile-${l.testId}`}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-xl text-sm font-medium ${
                    isActive
                      ? "bg-[#CAF0F8]/60 text-brand-primary"
                      : "text-brand-muted hover:bg-brand-surface"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <a
              href={`tel:+${CLINIC.phoneRaw}`}
              data-testid="mobile-call-link"
              className="px-3 py-3 rounded-xl text-sm font-medium text-brand-primary flex items-center gap-2"
            >
              <Phone size={16} /> {CLINIC.phoneDisplay}
            </a>
            <Link to="/book" data-testid="mobile-book-cta" className="btn-accent mt-2 w-full">
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
