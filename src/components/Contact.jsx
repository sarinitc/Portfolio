import { motion, useReducedMotion } from "framer-motion";

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();

  const blockInitial = shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 };
  const blockAnimate = { opacity: 1, y: 0 };

  return (
    <section id="contact" className="section-container">
      <div className="space-y-2">
        <p className="section-heading">Contact</p>
        <h2 className="section-title">
          Let&apos;s connect about projects, collaboration, or learning.
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-[1.1fr,0.9fr]">
        <motion.form
          initial={blockInitial}
          whileInView={blockAnimate}
          viewport={{ once: true, amount: 0.4 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5 }}
          className="glass-panel flex flex-col gap-4 p-6"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="text-xs font-medium text-slate-300"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none ring-accent/40 focus:border-accent focus:ring-2"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="text-xs font-medium text-slate-300"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none ring-accent/40 focus:border-accent focus:ring-2"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="text-xs font-medium text-slate-300"
            >
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none ring-accent/40 focus:border-accent focus:ring-2"
              placeholder="Tell me about your project or question..."
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-accent px-4 py-2 text-xs font-semibold text-slate-950 shadow-soft transition hover:bg-sky-400"
          >
            Send (mock)
          </button>
          <p className="text-[11px] text-slate-400">
            This is a demo form. You can reach me directly using the links on
            the right.
          </p>
        </motion.form>

        <motion.div
          initial={blockInitial}
          whileInView={blockAnimate}
          viewport={{ once: true, amount: 0.4 }}
          transition={
            shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.1 }
          }
          className="glass-panel flex flex-col gap-4 p-6 text-sm text-slate-300"
        >
          <h3 className="text-sm font-semibold text-slate-100">Social</h3>
          <ul className="space-y-2">
            <li>
              <a
                href="mailto:example@email.com"
                className="transition hover:text-accent"
              >
                Email
              </a>
            </li>
            <li>
              <a
                href="https://github.com/cheavsarin"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-accent"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-accent"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-accent"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href="https://www.tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-accent"
              >
                TikTok
              </a>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
