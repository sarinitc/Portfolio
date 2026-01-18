import { useState, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJava,
  FaGitAlt,
  FaDocker,
  FaLinux
} from "react-icons/fa";
import {
  SiJavascript,
  SiTailwindcss,
  SiFramer,
  SiMongodb,
  SiGithub,
  SiPostman,
  SiMysql
} from "react-icons/si";

const categories = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "tools", label: "Tools" }
];

const skills = [
  { name: "React", icon: FaReact, color: "text-sky-400", category: "frontend" },
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "text-yellow-400",
    category: "frontend"
  },
  { name: "HTML", icon: FaHtml5, color: "text-orange-500", category: "frontend" },
  { name: "CSS", icon: FaCss3Alt, color: "text-blue-400", category: "frontend" },
  { name: "Tailwind", icon: SiTailwindcss, color: "text-sky-400", category: "frontend" },
  { name: "Framer Motion", icon: SiFramer, color: "text-pink-500", category: "frontend" },
  { name: "Java", icon: FaJava, color: "text-orange-500", category: "backend" },
  { name: "C++", icon: null, color: "text-slate-50", category: "backend" },
  { name: "SQL", icon: SiMysql, color: "text-sky-400", category: "backend" },
  { name: "MongoDB", icon: SiMongodb, color: "text-emerald-400", category: "backend" },
  { name: "Git", icon: FaGitAlt, color: "text-orange-500", category: "tools" },
  { name: "GitHub", icon: SiGithub, color: "text-slate-100", category: "tools" },
  { name: "Docker", icon: FaDocker, color: "text-sky-400", category: "tools" },
  { name: "Linux / CLI", icon: FaLinux, color: "text-amber-400", category: "tools" },
  { name: "VS Code", icon: null, color: "text-sky-400", category: "tools" },
  { name: "Postman", icon: SiPostman, color: "text-orange-400", category: "tools" }
];

const titleVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const skillsContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08
    }
  }
};

const skillCardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" }
  }
};

function SkillIcon({ skill }) {
  const Icon = skill.icon;
  if (!Icon) {
    return (
      <span className="text-xs font-semibold text-slate-50 md:text-sm">
        {skill.name.slice(0, 2).toUpperCase()}
      </span>
    );
  }
  const colorClass = skill.color ?? "text-slate-50";
  return <Icon className={`h-7 w-7 md:h-8 md:w-8 ${colorClass}`} />;
}

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = useMemo(() => {
    if (activeCategory === "all") {
      return skills;
    }
    return skills.filter((skill) => skill.category === activeCategory);
  }, [activeCategory]);

  const marqueeSkills = useMemo(
    () => [...filteredSkills, ...filteredSkills],
    [filteredSkills]
  );

  return (
    <motion.section
      id="skills"
      className="section-container relative skills-bg"
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? false : "visible"}
      viewport={shouldReduceMotion ? undefined : { once: true, amount: 0.3 }}
    >
      <div className="skills-bg-layer" aria-hidden="true">
        <div className="skills-stars" />
        <div className="skills-shooting skills-shooting-1" />
        <div className="skills-shooting skills-shooting-2" />
        <div className="skills-shooting skills-shooting-3" />
        <div className="skills-shooting skills-shooting-4" />
      </div>
      <motion.div
        className="space-y-2 text-center"
        variants={titleVariants}
        initial={shouldReduceMotion ? "visible" : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
      >
        <p className="section-heading">My Skills</p>
        <h2 className="section-title">Technologies I work with</h2>
        <p className="mx-auto max-w-2xl text-sm text-slate-300 md:text-base">
          A snapshot of the tools and technologies I use to build modern web experiences.
        </p>
      </motion.div>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {categories.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={
                isActive
                  ? "rounded-full bg-accent px-5 py-2 text-xs font-semibold text-slate-950 shadow-soft transition hover:bg-sky-400 md:text-sm"
                  : "rounded-full border border-slate-700 bg-slate-900/70 px-5 py-2 text-xs font-semibold text-slate-200 transition hover:border-accent hover:text-accent md:text-sm"
              }
            >
              {category.label}
            </button>
          );
        })}
      </div>
      {shouldReduceMotion ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-3 md:grid-cols-4">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="flex flex-col items-center gap-2 rounded-2xl bg-transparent p-2"
            >
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent via-sky-500 to-indigo-500 p-[2px] shadow-soft md:h-18 md:w-18">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-950">
                  <SkillIcon skill={skill} />
                </div>
              </div>
              <span className="text-xs font-medium text-slate-200 md:text-sm">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <motion.div
          variants={skillsContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mt-8 space-y-6"
        >
          <div className="skills-marquee">
            <div className="skills-marquee-track skills-marquee-track-left">
              {marqueeSkills.map((skill, index) => (
                <motion.div
                  key={`${skill.name}-row1-${index}`}
                  variants={skillCardVariants}
                  whileHover={{ scale: 1.06, y: -4 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="flex flex-col items-center gap-2 rounded-2xl bg-transparent p-2"
                >
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent via-sky-500 to-indigo-500 p-[2px] shadow-soft md:h-18 md:w-18">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-950">
                      <SkillIcon skill={skill} />
                    </div>
                  </div>
                  <span className="text-xs font-medium text-slate-200 md:text-sm">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="skills-marquee">
            <div className="skills-marquee-track skills-marquee-track-right">
              {marqueeSkills.map((skill, index) => (
                <motion.div
                  key={`${skill.name}-row2-${index}`}
                  variants={skillCardVariants}
                  whileHover={{ scale: 1.06, y: -4 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="flex flex-col items-center gap-2 rounded-2xl bg-transparent p-2"
                >
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent via-sky-500 to-indigo-500 p-[2px] shadow-soft md:h-18 md:w-18">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-950">
                      <SkillIcon skill={skill} />
                    </div>
                  </div>
                  <span className="text-xs font-medium text-slate-200 md:text-sm">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </motion.section>
  );
}
