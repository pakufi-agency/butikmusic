import Link from "next/link";
import type { Service } from "@/content/services";

/**
 * Index-style rows. On hover a signal wash sweeps in and the description opens.
 * Without hover (touch), the description is always visible.
 */
export function ServicesList({ services }: { services: Service[] }) {
  return (
    <ul className="border-mist/15 border-t">
      {services.map((s) => (
        <li key={s.slug} className="border-mist/15 border-b">
          <Link
            href={`/services#${s.slug}`}
            className="group relative grid grid-cols-[3rem_1fr_auto] items-baseline gap-x-4 overflow-hidden py-7 md:grid-cols-[6rem_1fr_1fr_auto] md:py-9"
            data-cursor="Explore"
          >
            <span
              aria-hidden
              className="bg-signal ease-expo absolute inset-0 origin-bottom scale-y-0 transition-transform duration-700 group-hover:scale-y-100"
            />
            <span className="text-mist group-hover:text-ink relative text-sm transition-colors duration-500">
              {s.index}
            </span>
            <span className="text-display-sm ease-expo group-hover:text-ink relative font-medium transition-[color,transform] duration-700 group-hover:translate-x-2">
              {s.title}
            </span>
            <span className="text-mist ease-expo group-hover:text-ink can-hover:md:translate-y-3 can-hover:md:opacity-0 can-hover:md:group-hover:translate-y-0 can-hover:md:group-hover:opacity-100 relative col-span-3 col-start-2 mt-2 transition-all duration-700 md:col-span-1 md:col-start-3 md:mt-0">
              {s.short}
            </span>
            <span
              aria-hidden
              className="ease-expo group-hover:text-ink relative col-start-3 row-start-1 text-2xl transition-[color,transform] duration-700 group-hover:-rotate-45 md:col-start-4"
            >
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
