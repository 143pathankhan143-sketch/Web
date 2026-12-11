import { useState } from "react";
import Menu from "lucide-react/icons/menu";
import X from "lucide-react/icons/x";
import ArrowUpRight from "lucide-react/icons/arrow-up-right";
import { brand, nav } from "../../config/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur">
      <nav aria-label="Main" className="container-page flex h-16 items-center justify-between">
        <a
          href="#home"
          className="flex flex-col leading-none"
          onClick={() => setOpen(false)}
        >
          <span className="font-wordmark inline-block bg-gradient-to-r from-violet to-mint bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">
            {brand.name}
          </span>
          <span className="mt-1 text-[9px] font-semibold tracking-[0.3em] text-mint/90 uppercase sm:text-[10px]">
            {brand.tagline}
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm font-medium text-ivory/75 transition-colors hover:text-mint"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="btn btn-primary">
              Let's Talk
              <ArrowUpRight aria-hidden size={16} />
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-md text-ivory md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="border-t border-white/10 bg-ink md:hidden">
          <ul className="container-page flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block rounded-md px-3 py-3 text-base font-medium text-ivory/85 hover:bg-white/5 hover:text-mint"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <a
                href="#contact"
                className="btn btn-primary w-full"
                onClick={() => setOpen(false)}
              >
                Let's Talk
                <ArrowUpRight aria-hidden size={16} />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
