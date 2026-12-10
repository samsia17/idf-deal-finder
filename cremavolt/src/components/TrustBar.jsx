import data from "../lib/content";
import Icon from "./Icons";

/** Dark reassurance band right under the buy box: removes the top purchase objections. */
export default function TrustBar() {
  return (
    <section aria-label="Why shop with us" className="bg-espresso text-white">
      <ul className="container-x grid grid-cols-2 gap-x-4 gap-y-5 py-6 md:grid-cols-4 md:py-8">
        {data.trustBar.map((t) => (
          <li key={t.title} className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-[#FDBA74]">
              <Icon name={t.icon} size={20} strokeWidth={1.8} />
            </span>
            <span className="min-w-0">
              <span className="block text-[14.5px] font-semibold leading-tight">{t.title}</span>
              <span className="block truncate text-[12.5px] text-white/70">{t.body}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
