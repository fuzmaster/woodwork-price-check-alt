import { Hammer } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-amber-950/10 bg-white/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-950 text-amber-300 shadow-lg" aria-hidden="true">
            <Hammer size={25} strokeWidth={2.4} />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-800">Woodwork</p>
            <h1 className="text-2xl font-black tracking-tight text-stone-950 sm:text-3xl">Price Check</h1>
          </div>
        </div>

        <p className="max-w-2xl text-sm leading-6 text-stone-700 sm:text-base">
          A fast pricing calculator for handmade woodworking projects, built for makers who keep undercharging.
        </p>
      </div>
    </header>
  );
}
