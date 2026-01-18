import { motion, useReducedMotion } from "framer-motion";

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  const cardInitial = shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 };
  const cardAnimate = { opacity: 1, y: 0 };

  return (
    <section id="about" className="section-container">
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <motion.div
          initial={cardInitial}
          whileInView={cardAnimate}
          viewport={{ once: true, amount: 0.4 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45 }}
          className="flex-1 space-y-3"
        >
          <p className="section-heading">About Me</p>
          <h2 className="section-title">
            Software developer focused on clean, modern web experiences.
          </h2>
          <p className="text-sm leading-relaxed text-slate-300 md:text-base">
            I believe in learning by doing – building real projects, iterating on
            feedback, and improving the foundations every day. I enjoy turning
            ideas into reliable, well-structured user experiences.
          </p>
          <p className="text-sm leading-relaxed text-slate-300 md:text-base">
            My current focus is on React, JavaScript, and modern CSS, while
            strengthening backend skills with Java, SQL, MongoDB, and tools like
            Docker and Linux.
          </p>
        </motion.div>
        <motion.div
          initial={cardInitial}
          whileInView={cardAnimate}
          viewport={{ once: true, amount: 0.4 }}
          transition={
            shouldReduceMotion ? { duration: 0 } : { duration: 0.45, delay: 0.08 }
          }
          className="glass-panel flex-1 p-6 text-sm text-slate-300 md:text-base"
        >
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                What I care about
              </p>
              <ul className="mt-2 space-y-1.5">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>Clean, readable code and simple architecture.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>Consistent UI and smooth user experience.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>Continuous learning with real-world projects.</span>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Currently exploring
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="pill">React patterns</span>
                <span className="pill">TypeScript basics</span>
                <span className="pill">REST APIs</span>
                <span className="pill">Docker</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="mt-6 grid gap-3 text-center text-xs text-slate-300 md:grid-cols-3 md:text-sm">
        <motion.div
          initial={cardInitial}
          whileInView={cardAnimate}
          viewport={{ once: true, amount: 0.4 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4, delay: 0.05 }}
          className="glass-panel flex flex-col gap-1 p-3"
        >
          <span className="text-lg font-semibold text-slate-50 md:text-xl">
            1+
          </span>
          <span className="text-slate-400">years of consistent coding</span>
        </motion.div>
        <motion.div
          initial={cardInitial}
          whileInView={cardAnimate}
          viewport={{ once: true, amount: 0.4 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4, delay: 0.1 }}
          className="glass-panel flex flex-col gap-1 p-3"
        >
          <span className="text-lg font-semibold text-slate-50 md:text-xl">
            5+
          </span>
          <span className="text-slate-400">academic and personal projects</span>
        </motion.div>
        <motion.div
          initial={cardInitial}
          whileInView={cardAnimate}
          viewport={{ once: true, amount: 0.4 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4, delay: 0.15 }}
          className="glass-panel flex flex-col gap-1 p-3"
        >
          <span className="text-lg font-semibold text-slate-50 md:text-xl">
            Always
          </span>
          <span className="text-slate-400">learning new tools and concepts</span>
        </motion.div>
      </div>
    </section>
  );
}
