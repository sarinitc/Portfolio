import { useState } from "react";

const sections = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "visual", label: "Programming" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Tech Journey" },
  { id: "contact", label: "Contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 md:px-6">
        <a href="#hero" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-accent to-sky-500" />
          <div className="text-sm font-semibold tracking-wide text-slate-100">
            Cheav Sarin
          </div>
        </a>

        <button
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-100 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
        >
          <span className="sr-only">Menu</span>
          <div className="space-y-1.5">
            <span className="block h-0.5 w-4 bg-slate-100" />
            <span className="block h-0.5 w-4 bg-slate-100" />
          </div>
        </button>

        <div className="hidden items-center gap-6 text-xs font-medium text-slate-200 md:flex">
          {sections.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="relative translate-y-0 transition-all duration-200 hover:-translate-y-0.5 hover:text-accent focus-visible:outline-none focus-visible:text-accent after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-accent after:to-sky-400 after:transition-all after:duration-200 hover:after:w-full focus-visible:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {open && (
        <div className="border-t border-slate-800 bg-slate-950/95 px-4 pb-4 pt-2 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-slate-100">
            {sections.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-lg px-2 py-1.5 hover:bg-slate-900"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
