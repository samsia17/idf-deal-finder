import data from "../lib/content";
import { useCart } from "../lib/cart";
import Icon from "./Icons";
import Wordmark from "./Wordmark";

export default function Header({ home = true }) {
  const { count, setOpen } = useCart();
  const link = (href) => (home ? href : `/${href}`);

  return (
    <header className="glass sticky top-0 z-40 border-x-0 border-t-0" style={{ background: "rgba(251,246,239,0.88)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", boxShadow: "none" }}>
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <a href={home ? "#top" : "/"} aria-label={`${data.brand.name} — home`} className="rounded-md">
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {data.nav.map((n) => (
              <li key={n.href}>
                <a href={link(n.href)} className="text-sm text-fg2 transition-colors hover:text-fg">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={link("#shop")} className="btn btn-primary btn-sm hidden md:inline-flex">
            Shop now
            <span className="charge-dot" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative grid h-11 w-11 place-items-center rounded-full text-fg transition-colors hover:bg-fg/[0.06]"
            aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
          >
            <Icon name="cart" size={22} />
            {count > 0 && (
              <span className="absolute right-1 top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-copper px-1 font-mono text-[12px] font-medium text-copper-ink">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
