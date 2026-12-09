import { brand, nav } from "../../config/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ink text-ivory">
      <div className="container-page flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <p className="font-wordmark inline-block bg-gradient-to-r from-violet to-mint bg-clip-text text-xl font-extrabold tracking-tight text-transparent">
            {brand.name}
          </p>
          <p className="mt-1 text-[10px] font-semibold tracking-[0.3em] text-mint/90 uppercase">
            {brand.tagline}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-col gap-2">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-ivory/70 transition-colors hover:text-mint"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {brand.name} {brand.descriptor}. All rights reserved.
          </p>
          <p>All portfolio pieces are labelled Sample Concept / Demo Project.</p>
        </div>
      </div>
    </footer>
  );
}
