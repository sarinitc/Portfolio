import { motion, useReducedMotion } from "framer-motion";

const steps = [
  {
    label: "Understand the problem",
    step: "Step 1"
  },
  {
    label: "Design small, clear steps",
    step: "Step 2"
  },
  {
    label: "Turn ideas into code",
    step: "Step 3"
  },
  {
    label: "Refactor and improve",
    step: "Step 4"
  }
];

export default function ProgrammingVisual() {
  const shouldReduceMotion = useReducedMotion();

  const containerInitial = shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 };
  const containerAnimate = { opacity: 1, y: 0 };
  const rowInitial = shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 12 };
  const rowAnimate = { opacity: 1, x: 0 };

  return (
    <section id="visual" className="section-container">
      <div className="space-y-2">
        <p className="section-heading">Programming Visual</p>
        <h2 className="section-title">
          A small visual that represents how I think about code.
        </h2>
      </div>
      <motion.div
        initial={containerInitial}
        whileInView={containerAnimate}
        viewport={{ once: true, amount: 0.4 }}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.6 }}
        className="glass-panel grid gap-6 p-6 md:grid-cols-[1.2fr,0.8fr]"
      >
        <div className="space-y-3 text-sm text-slate-300 md:text-base">
          <p>
            I like to break problems into small, readable pieces. Clean
            functions, clear data flow, and simple structures make it easier to
            reason about code and debug when something goes wrong.
          </p>
          <p>
            This section is a visual reminder to keep things modular, testable,
            and easy to understand – just like a good codebase.
          </p>
        </div>
        <div className="relative">
          <motion.div
            initial={containerInitial}
            whileInView={containerAnimate}
            viewport={{ once: true, amount: 0.3 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5 }}
            className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 p-4 shadow-soft"
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="ml-2 text-[11px] text-slate-500">
                problem-solving-session.js
              </span>
            </div>
            <div className="mt-4 space-y-2 text-[11px] font-mono text-slate-300">
              {steps.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={rowInitial}
                  whileInView={rowAnimate}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.35, delay: index * 0.05 }
                  }
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : { scale: 1.02, backgroundColor: "rgba(15,23,42,0.95)" }
                  }
                  className="flex items-center justify-between rounded-xl bg-slate-900/70 px-3 py-2"
                >
                  <span className="text-slate-400">{item.label}</span>
                  <span className="pill">{item.step}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
