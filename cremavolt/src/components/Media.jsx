import { useEffect, useRef, useState } from "react";
import { useInView, usePrefersReducedMotion } from "../lib/hooks";

/** Dashed, labeled box shown wherever real media is missing. */
export function Placeholder({ label, className = "", children }) {
  return (
    <div className={`ph ${className}`} role="img" aria-label={`Media placeholder: ${label}`}>
      {children}
      <span className="ph-label relative">{label}</span>
    </div>
  );
}

/**
 * Image or video with graceful placeholder fallback.
 * - Video: muted, playsinline, loop, preload="none", poster; the source is only attached
 *   once the element nears the viewport. Autoplay is skipped under reduced motion.
 * - Image: lazy by default, explicit width/height, optional AVIF/WebP via `sources`.
 */
export default function Media({
  src,
  poster,
  type,
  alt = "",
  label,
  ratio = "4 / 5",
  width = 1080,
  height = 1350,
  priority = false,
  sources = [],
  className = "",
  rounded = "rounded-card",
}) {
  const isVideo = type === "video" || /\.(mp4|webm|mov)$/i.test(src || "");
  const reduced = usePrefersReducedMotion();
  const [ref, near] = useInView({ rootMargin: "300px 0px", once: true });
  const [inRef, visible] = useInView({ threshold: 0.2 });
  const videoRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !loaded) return;
    if (visible && !reduced) v.play().catch(() => {});
    else v.pause();
  }, [visible, loaded, reduced]);

  if (!src) {
    return (
      <div className={className} style={{ aspectRatio: ratio }}>
        <Placeholder label={label || "[MEDIA]"} />
      </div>
    );
  }

  if (isVideo) {
    return (
      <div ref={ref} className={`relative overflow-hidden bg-base2 ${rounded} ${className}`} style={{ aspectRatio: ratio }}>
        <div ref={inRef} className="absolute inset-0">
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            muted
            loop
            playsInline
            preload="none"
            poster={poster || undefined}
            aria-label={alt}
            src={near ? src : undefined}
            onLoadedData={() => setLoaded(true)}
            width={width}
            height={height}
          />
        </div>
      </div>
    );
  }

  return (
    <picture className={`block overflow-hidden ${rounded} ${className}`} style={{ aspectRatio: ratio }}>
      {sources.map((s) => (
        <source key={s.srcSet} type={s.type} srcSet={s.srcSet} sizes={s.sizes} />
      ))}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchpriority={priority ? "high" : undefined}
        className="h-full w-full object-cover"
      />
    </picture>
  );
}
