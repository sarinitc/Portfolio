import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import profileImage from "../image.png";

export default function Hero() {
  const [version, setVersion] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const fullName = "Cheav Sarin";
  const [nameIndex, setNameIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setNameIndex(fullName.length);
      return;
    }

    setNameIndex(0);
  }, [version, shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    let timeoutId;

    if (nameIndex < fullName.length) {
      timeoutId = setTimeout(() => {
        setNameIndex((prev) => prev + 1);
      }, 120);
    } else {
      timeoutId = setTimeout(() => {
        setNameIndex(0);
      }, 1400);
    }

    return () => {
      clearTimeout(timeoutId);
    };
  }, [nameIndex, shouldReduceMotion]);

  const handleReload = () => {
    setVersion((v) => v + 1);
  };

  return (
    <section
      id="hero"
      className="section-container min-h-[70vh] items-center justify-center md:flex-row md:py-20"
    >
      <div className="flex flex-1 flex-col gap-6">
        <p className="section-heading">Software Developer Portfolio</p>
        <motion.h1
          key={version}
          initial={
            shouldReduceMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 16 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.6 }}
          className="text-3xl font-semibold leading-tight text-slate-50 md:text-4xl lg:text-5xl"
        >
          Hi, I&apos;m{" "}
          <motion.span
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0 }
            }
            animate={{ opacity: 1 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.9, delay: 0.1 }
            }
            className="bg-gradient-to-r from-accent to-sky-400 bg-clip-text text-transparent"
          >
            {fullName.slice(0, nameIndex)}
            {!shouldReduceMotion && (
              <span className="ml-1 inline-block h-5 w-[2px] translate-y-[1px] bg-accent md:h-6" />
            )}
          </motion.span>
          , software developer.
        </motion.h1>
        <p className="max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
          I enjoy building clean, reliable web applications and learning backend
          technologies step by step. This portfolio is a snapshot of my skills,
          projects, and learning journey as an aspiring software engineer.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center rounded-full bg-accent px-4 py-2 text-xs font-semibold text-slate-950 shadow-soft transition-transform transition-colors duration-200 hover:-translate-y-0.5 hover:bg-sky-400 md:text-sm"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-100 transition-transform transition-colors duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent md:text-sm"
          >
            Get in Touch
          </a>
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-100 transition-transform transition-colors duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent md:text-sm"
          >
            Download Resume (PDF)
          </a>
          <span className="pill">Learning by doing • Step by step</span>
        </div>
      </div>

      <div className="mt-10 flex flex-1 justify-center md:mt-0">
        <div className="relative">
          <div className="glass-panel relative flex items-center justify-center rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 p-1.5 shadow-soft md:p-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={version}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, filter: "blur(16px)", scale: 0.9 }
                }
                animate={
                  shouldReduceMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, filter: "blur(0px)", scale: 1 }
                }
                exit={
                  shouldReduceMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, filter: "blur(16px)", scale: 1.05 }
                }
                transition={
                  shouldReduceMotion ? { duration: 0 } : { duration: 1 }
                }
                className="relative flex aspect-square w-44 items-center justify-center overflow-hidden rounded-2xl bg-slate-900 md:w-52"
              >
                <div className="pointer-events-none absolute inset-0 rounded-2xl border border-slate-700/70" />
                <img
                  src={profileImage}
                  alt="Cheav Sarin"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <button
            type="button"
            onClick={handleReload}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-[11px] font-medium text-slate-200 shadow-soft transition hover:border-accent hover:text-accent"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Reload profile animation
          </button>
        </div>
      </div>
    </section>
  );
}
