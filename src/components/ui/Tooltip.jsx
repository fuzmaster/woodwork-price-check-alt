import { CircleHelp } from "lucide-react";
import { useState } from "react";

export default function Tooltip({ text }) {
  const [open, setOpen] = useState(false);

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        aria-label="Show help"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        onBlur={() => setOpen(false)}
        className="inline-flex h-6 w-6 items-center justify-center rounded-full text-stone-500 transition hover:bg-amber-100 hover:text-amber-900"
      >
        <CircleHelp size={16} />
      </button>

      {open ? (
        <span
          role="tooltip"
          className="absolute left-1/2 top-8 z-20 w-64 -translate-x-1/2 rounded-xl bg-stone-950 p-3 text-left text-xs font-semibold leading-5 text-white shadow-xl"
        >
          {text}
        </span>
      ) : null}
    </span>
  );
}
