import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
  align?: "center" | "left";
};

export default function SectionHeader({ eyebrow, title, sub, align = "center" }: Props) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <Reveal className={`max-w-2xl ${alignCls} mb-14 md:mb-20`}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="display text-4xl md:text-6xl">{title}</h2>
      {sub && <p className="mt-5 font-medium leading-relaxed text-charcoal/80">{sub}</p>}
    </Reveal>
  );
}
