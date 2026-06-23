import Reveal from "./reveal";

export default function SectionHeading({
  eyebrow,
  title,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={align === "center" ? "text-center" : "text-left"}>
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="font-display text-4xl md:text-5xl leading-tight">{title}</h2>
    </Reveal>
  );
}
