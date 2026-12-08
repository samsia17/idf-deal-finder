import { forwardRef } from "react";
import data from "../lib/content";
import PaymentIcons from "./PaymentIcons";
import Wordmark from "./Wordmark";

const f = data.footer;
const biz = data.business;

const Footer = forwardRef(function Footer(_, ref) {
  return (
    <footer ref={ref} className="border-t hairline bg-base2 pb-10 pt-16 md:pt-20">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark />
            <p className="mt-4 max-w-[34ch] text-fg2">{f.tagline}</p>
            <PaymentIcons className="mt-6" />
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1">
              {f.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[14.5px] text-fg2 transition-colors hover:text-fg">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <address className="not-italic md:col-span-4">
            <p className="mono text-[10.5px] text-muted">Contact</p>
            <p className="mt-2 text-[14.5px] text-fg">{biz.email}</p>
            {biz.phone && <p className="mt-1 text-[14.5px] text-fg2">{biz.phone}</p>}
            <p className="mt-3 text-[13.5px] leading-relaxed text-fg2">
              {biz.legalName}
              <br />
              {biz.address}
            </p>
          </address>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t hairline pt-6 text-[12.5px] leading-relaxed text-muted md:flex-row md:justify-between">
          <p className="max-w-[70ch]">{f.disclaimer}</p>
          <p className="shrink-0">{f.copyright}</p>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
