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
    <div className="relative z-50 flex h-8 items-center justify-center bg-fg px-10 text-center">
      <p className="truncate font-sans text-[13px] font-medium text-copper-ink">
        {data.announcement.text}
      </p>
      <button
        type="button"
        onClick={dismiss}
        className="absolute right-1 top-0 grid h-8 w-8 place-items-center text-copper-soft transition-colors hover:text-white"
        aria-label="Dismiss announcement"
      >
        <Icon name="close" size={14} />
      </button>
    </div>
  );
}
