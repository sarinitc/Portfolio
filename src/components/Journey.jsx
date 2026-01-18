import { motion, useReducedMotion } from "framer-motion";

const steps = [
  {
    period: "2023",
    title: "Getting Started with Programming",
    description:
      "Learned programming basics with C++ and Java, focusing on problem solving and OOP."
  },
  {
    period: "2024",
    title: "Web Development Foundations",
    description:
      "Explored HTML, CSS, and JavaScript, then moved into React and modern tooling."
  },
  {
    period: "2025",
    title: "Backend & Databases",
    description:
      "Practiced SQL, MongoDB, REST APIs, and tools like Postman and Docker."
  },
  {
    period: "Next",
    title: "Becoming a Professional Software Developer",
    description:
      "Building real-world projects, sharpening fundamentals, and preparing for junior developer roles."
  }
];

export default function Journey() {
  const shouldReduceMotion = useReducedMotion();

  const itemInitial = shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 };
  const itemAnimate = { opacity: 1, x: 0 };

  return (
    <section id="journey" className="section-container">
      <div className="space-y-2">
        <p className="section-heading">Tech Journey</p>
        <h2 className="section-title">
          Learning step by step, with a focus on fundamentals.
        </h2>
      </div>
      <ol className="relative mt-4 space-y-6 border-l border-slate-800 pl-4">
        {steps.map((step, index) => (
          <motion.li
            key={step.title}
            initial={itemInitial}
            whileInView={itemAnimate}
            viewport={{ once: true, amount: 0.4 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.45, delay: index * 0.04 }
            }
            className="ml-2"
          >
            <div className="absolute -left-[11px] mt-1 h-2.5 w-2.5 rounded-full border border-accent bg-slate-950" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              {step.period}
            </p>
            <h3 className="mt-1 text-sm font-semibold text-slate-100 md:text-base">
              {step.title}
            </h3>
            <p className="mt-1 text-sm text-slate-300">{step.description}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
