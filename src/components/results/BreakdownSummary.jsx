import { formatCurrency, formatPercent } from "../../utils/formatters.js";

export default function BreakdownSummary({ pricing, profitMarginPercent, overheadPercent }) {
  const rows = [
    ["Materials", formatCurrency(pricing.materialsCost)],
    ["Supplies", formatCurrency(pricing.suppliesCost)],
    ["Labor", `${pricing.laborHours.toFixed(1)} hrs × ${formatCurrency(pricing.hourlyRate)} = ${formatCurrency(pricing.laborCost)}`],
    [`Overhead (${formatPercent(overheadPercent)})`, formatCurrency(pricing.overheadCost)],
    ["Base Cost", formatCurrency(pricing.baseCost)],
    [`Profit (${formatPercent(profitMarginPercent)})`, formatCurrency(pricing.profitAmount)],
  ];

  return (
    <article className="rounded-3xl border border-stone-950/10 bg-white/86 p-5 shadow-soft backdrop-blur sm:p-7">
      <h3 className="text-xl font-black text-stone-950">Pricing Breakdown</h3>
      <p className="mt-2 text-sm leading-6 text-stone-700">
        This shows why the fair price is not random. You can copy it, save it, or send it with a quote.
      </p>

      <dl className="mt-5 divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white">
        {rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[1fr_auto] gap-4 px-4 py-3">
            <dt className="text-sm font-bold text-stone-700">{label}</dt>
            <dd className="text-right text-sm font-black text-stone-950">{value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
