export default function Button({ children, onClick, ariaLabel }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-amber-300 px-5 py-3 text-sm font-black text-stone-950 shadow-sm transition hover:bg-amber-200 active:translate-y-px"
    >
      {children}
    </button>
  );
}
