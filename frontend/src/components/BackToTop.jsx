import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      data-testid="back-to-top-btn"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-6 right-24 z-40 grid place-items-center w-12 h-12 rounded-full bg-brand-primary text-white shadow-lg hover:shadow-xl hover:bg-brand-primary-dark hover:-translate-y-1 transition-all duration-200"
    >
      <ArrowUp size={20} />
    </button>
  );
}
