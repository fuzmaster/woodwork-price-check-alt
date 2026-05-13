import { formatCurrency } from "../../utils/formatters.js";

const toneClasses = {
  muted: "bg-white/8 border-white/10 text-stone-200",
  highlight: "bg-amber-300 border-amber-200 text-stone-950",
  premium: "bg-white border-white text-stone-950",
};

export default function PriceDisplayCard({ label, price, description, tone = "muted" }) {
  return (
    <article className={`rounded-2xl border p-4 ${toneClasses[tone]}`}>
      <p className="text-sm font-black uppercase tracking-[0.12em] opacity-80">{label}</p>
      <p className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{formatCurrency(price)}</p>
      <p className="mt-3 text-sm leading-6 opacity-82">{description}</p>
    </article>
  );
}
