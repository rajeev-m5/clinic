import { motion } from "framer-motion";

export default function SectionHeader({ eyebrow, title, description, center = true, testId }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`${center ? "text-center mx-auto" : ""} max-w-3xl mb-12`}
      data-testid={testId}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-brand-ink leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base md:text-lg text-brand-muted leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
