import Reveal from "./Reveal";

export default function SectionHead({ eyebrow, heading, sub, id, center = false, light = false, className = "" }) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-text ${className}`}>
      {eyebrow && (
        <Reveal as="p" className={`eyebrow mb-4 ${light ? "!text-copper-deep" : ""}`}>
          {eyebrow}
        </Reveal>
      )}
      <Reveal as="h2" i={1} id={id} className={`h2 ${light ? "text-ink" : "text-fg"}`}>
        {heading}
      </Reveal>
      {sub && (
        <Reveal as="p" i={2} className={`mt-5 text-[16px] md:text-lg ${light ? "text-ink/70" : "text-fg2"} ${center ? "mx-auto" : ""}`} style={{ maxWidth: "60ch" }}>
          {sub}
        </Reveal>
      )}
    </div>
  );
}
