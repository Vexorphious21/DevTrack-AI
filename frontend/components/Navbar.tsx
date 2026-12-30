"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Terminal, Menu, X } from "lucide-react";
export default function Navbar() {
  const [open, setOpen] = useState(false),
    path = usePathname();
  return (
    <header className="border-b border-white/10">
      <div className="wrap flex items-center justify-between flex-wrap py-5">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold tracking-tight"
        >
          <Terminal className="bg-mint text-black rounded-lg p-1" size={32} />{" "}
          DevTrack <span className="text-mint">AI</span>
        </Link>
        <nav
          className={
            (open ? "flex" : "hidden") +
            " order-3 w-full flex-col gap-6 pt-6 md:flex md:flex-row md:w-auto md:order-none md:pt-0 text-sm font-medium"
          }
        >
          {["Home", "Dashboard", "Workspace", "AI review"].map((label, i) => {
            const url = ["/", "/dashboard", "/workspace", "/review"][i];
            return (
              <Link
                href={url}
                key={url}
                aria-current={path === url ? "page" : undefined}
                className="text-slate-300 hover:text-white aria-[current=page]:text-mint"
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
        <a
          className="hidden md:block border border-white/20 p-2 rounded-full"
          aria-label="GitHub profile"
          href="https://github.com/Vexorphious21"
        >
          <img src="/github.svg" width="19" height="19" alt="" />
        </a>
      </div>
    </header>
  );
}
