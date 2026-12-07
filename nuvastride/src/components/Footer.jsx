import { d, t } from '../lib/content'
import { Txt, Wordmark } from './ui'
import { PaymentBadges } from './Icons'

export default function Footer() {
  const f = d.footer
  return (
    <footer className="border-t hairline bg-ink">
      <div className="container-x py-14 md:py-20 grid md:grid-cols-[1.2fr_2fr] gap-10">
        <div>
          <Wordmark />
          <p className="mt-4 text-fg-2 text-sm">{f.tagline}</p>
          <p className="mt-6 text-sm text-fg-2">
            Contact: <Txt>{d.site.contactEmail}</Txt>
          </p>
        </div>
        <div className="flex flex-col gap-8 md:items-end">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
              {f.links.map((l) => (
                <li key={l.label}>
                  <a href={t(l.href)} className="text-fg-2 hover:text-fg transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <PaymentBadges items={d.payments} />
        </div>
      </div>
      <div className="border-t hairline">
        <div className="container-x py-6 flex flex-col md:flex-row gap-3 justify-between text-xs text-fg-2">
          <p>
            <span suppressHydrationWarning>© {new Date().getFullYear()}</span> {d.site.brandName}. {f.disclaimer}
          </p>
          <p>{f.smallPrint}</p>
        </div>
      </div>
    </footer>
  )
}
