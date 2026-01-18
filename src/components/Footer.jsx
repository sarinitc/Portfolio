export default function Footer() {
  return (
    <footer className="border-t border-slate-800">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 text-[11px] text-slate-500 md:flex-row md:items-center md:justify-between md:px-6">
        <p>
          © {new Date().getFullYear()} Cheav Sarin. Built with React and
          Tailwind CSS.
        </p>
        <div className="flex items-center gap-3 text-slate-400">
          <span>Follow:</span>
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/cheavsarin"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-[13px] text-slate-200 transition hover:border-accent hover:text-accent"
            >
              G
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-[13px] text-slate-200 transition hover:border-accent hover:text-accent"
            >
              in
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-[13px] text-slate-200 transition hover:border-accent hover:text-accent"
            >
              f
            </a>
            <a
              href="https://www.tiktok.com"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-[13px] text-slate-200 transition hover:border-accent hover:text-accent"
            >
              t
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

