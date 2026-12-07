import { useEffect, useState } from 'react'
import { d } from '../lib/content'
import { Txt } from './ui'
import Icon from './Icons'

const KEY = 'nvs-announce-dismissed'

export default function AnnouncementBar() {
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) setHidden(true)
    } catch {}
  }, [])
  if (!d.flags.showAnnouncement || hidden) return null
  return (
    <div className="relative z-50 h-8 bg-ink-2 border-b hairline text-fg-2">
      <div className="container-x h-full flex items-center justify-center">
        <p className="mono-label truncate text-[10px] sm:text-[11px] pr-8">
          <Txt>{d.announcement.text}</Txt>
        </p>
        <button
          type="button"
          onClick={() => {
            setHidden(true)
            try {
              sessionStorage.setItem(KEY, '1')
            } catch {}
          }}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 h-8 w-8 grid place-items-center text-fg-2 hover:text-fg rounded-full"
          aria-label={d.announcement.dismissLabel}
        >
          <Icon name="close" size={14} />
        </button>
      </div>
    </div>
  )
}
