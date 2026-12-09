import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="grain relative overflow-hidden bg-ink py-24 text-paper md:py-32">
      <div className="shell relative grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="eyebrow text-lime">404</p>
          <h1 className="display mt-6 text-[clamp(3rem,9vw,7rem)] text-paper">
            That page isn’t on{" "}
            <span className="serif-accent text-lime">the map.</span>
          </h1>
          <p className="mt-6 max-w-[40ch] text-[1rem] leading-relaxed text-paper/60">
            The link may be old, or we may have moved something. The useful
            parts of the site are still where you left them.
          </p>
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <ul className="space-y-3">
            {[
              { href: "/", label: "Home" },
              { href: "/services", label: "Services" },
              { href: "/approach", label: "Approach" },
              { href: "/insights", label: "Insights" },
              { href: "/contact", label: "Contact" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex items-center justify-between border-b border-white/10 py-3 text-[0.95rem] text-paper/70 transition-colors hover:text-paper"
                >
                  {item.label}
                  <ArrowUpRight className="size-4 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
