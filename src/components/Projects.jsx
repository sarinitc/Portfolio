import { motion, useReducedMotion } from "framer-motion";

const projects = [
  {
    title: "Library Management System",
    description: "Java-based OOP project for managing books, users, and loans.",
    stack: ["Java", "OOP", "MySQL"]
  },
  {
    title: "Movie App",
    description: "Movie discovery app using MongoDB and external APIs.",
    stack: ["JavaScript", "MongoDB", "REST APIs"]
  },
  {
    title: "Room Platform Concept",
    description:
      "Concept platform connecting room owners with visitors and students.",
    stack: ["React", "UX Design"]
  },
  {
    title: "React Portfolio Website",
    description:
      "This clean, modern portfolio built with React and Tailwind CSS.",
    stack: ["React", "Tailwind CSS", "Framer Motion"]
  },
  {
    title: "SQL Practice Project",
    description:
      "A collection of SQL queries and reporting exercises for learning.",
    stack: ["SQL", "Database Design"]
  }
];

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  const cardInitial = shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 };
  const cardAnimate = { opacity: 1, y: 0 };

  return (
    <section id="projects" className="section-container">
      <div className="space-y-2">
        <p className="section-heading">Projects</p>
        <h2 className="section-title">
          Selected projects that reflect my learning journey.
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={cardInitial}
            whileInView={cardAnimate}
            viewport={{ once: true, amount: 0.4 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.45, delay: index * 0.03 }
            }
            className="glass-panel flex flex-col border border-slate-800 p-5 transition hover:-translate-y-1 hover:border-accent hover:bg-slate-900/80"
          >
            <h3 className="text-base font-semibold text-slate-50">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              {project.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="pill">
                  {tech}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
