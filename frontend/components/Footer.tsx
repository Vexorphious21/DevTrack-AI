import Link from "next/link";
export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 text-sm text-slate-400">
      <div className="wrap flex flex-wrap items-center gap-5 py-7">
        <span className="mr-auto">© 2026 DevTrack AI</span>
        <Link href="/">Home</Link>
        <Link href="/workspace">Workspace</Link>
        <a
          href="https://github.com/Vexorphious21/DevTrack-AI"
          aria-label="GitHub repository"
        >
          <img src="/github.svg" width="20" height="20" alt="" />
        </a>
      </div>
    </footer>
  );
}
