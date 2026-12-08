import { useEffect, useState } from "react";
import data from "../lib/content";
import Icon from "./Icons";

const KEY = "cremavolt.announce.dismissed";

export default function AnnouncementBar() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY) === "1") setHidden(true);
    } catch {
      /* ignore */
    }
  }, []);
  if (!data.announcement.enabled || hidden) return null;

  const dismiss = () => {
    setHidden(true);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="relative z-50 flex h-8 items-center justify-center border-b hairline bg-base2 px-10 text-center">
      <p className="truncate font-mono text-[10.5px] uppercase text-fg2 md:text-[11px]" style={{ letterSpacing: "0.12em" }}>
        {data.announcement.text}
      </p>
      <button
        type="button"
        onClick={dismiss}
        className="absolute right-1 top-0 grid h-8 w-8 place-items-center text-fg2 transition-colors hover:text-fg"
        aria-label="Dismiss announcement"
      >
        <Icon name="close" size={14} />
      </button>
    </div>
  );
}
