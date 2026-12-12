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
                  className="block py-1.5 text-sm text-ivory/70 transition-colors hover:text-mint"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-ivory/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {brand.name} {brand.descriptor}. All rights reserved.
          </p>
          <p className="flex gap-4">
            <a href={`${import.meta.env.BASE_URL}privacy.html`} className="inline-flex items-center py-1.5 transition-colors hover:text-mint">
              Privacy Policy
            </a>
            <a href={`${import.meta.env.BASE_URL}terms.html`} className="inline-flex items-center py-1.5 transition-colors hover:text-mint">
              Terms &amp; Conditions
            </a>
          </p>
          <p>
            Labels on every piece show what it is: Sample Concept, Demo
            Project, Client Project, or Live Project.
          </p>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-page py-3 text-[11px] text-ivory/60">
          <p>
            Dragon mascot:{" "}
            <a
              href="https://sketchfab.com/3d-models/none-82f393a2e6c048ad80c171ce3b3a7b87"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center py-1.5 underline transition-colors hover:text-mint"
            >
              &ldquo;European Dragon&rdquo; by Regina Cachoa
            </a>{" "}
            on Sketchfab (CC BY4.0)
          </p>
        </div>
      </div>
    </footer>
  );
}
