import Tooltip from "../ui/Tooltip.jsx";

export default function InputField({
  id,
  label,
  value,
  onChange,
  prefix,
  suffix,
  min = 0,
  max,
  step = "0.01",
  help,
}) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-2">
        <label htmlFor={id} className="text-sm font-bold text-stone-900">
          {label}
        </label>
        {help ? <Tooltip text={help} /> : null}
      </div>

      <div className="relative">
        {prefix ? (
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-stone-500">
            {prefix}
          </span>
        ) : null}

        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(id, event.target.value)}
          className={[
            "w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-base font-semibold text-stone-950 shadow-sm transition",
            "hover:border-amber-700 focus:border-amber-800",
            prefix ? "pl-9" : "",
            suffix ? "pr-12" : "",
          ].join(" ")}
        />

        {suffix ? (
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-stone-500">
            {suffix}
          </span>
        ) : null}
      </div>
    </div>
  );
}
