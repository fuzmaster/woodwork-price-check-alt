import { useState } from "react";
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import PricingForm from "./components/forms/PricingForm.jsx";
import PriceDisplayCard from "./components/results/PriceDisplayCard.jsx";
import BreakdownSummary from "./components/results/BreakdownSummary.jsx";
import Button from "./components/ui/Button.jsx";
import { usePricingCalculator } from "./hooks/usePricingCalculator.js";
import { formatCurrency } from "./utils/formatters.js";

const initialInputs = {
  materialsCost: 85,
  suppliesCost: 12,
  laborHours: 6,
  hourlyRate: 35,
  overheadPercent: 15,
  profitMarginPercent: 25,
};

export default function App() {
  const [inputs, setInputs] = useState(initialInputs);
  const [copyStatus, setCopyStatus] = useState("idle");
  const pricing = usePricingCalculator(inputs);

  const handleInputChange = (field, value) => {
    setInputs((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const copyBreakdown = async () => {
    const summary = [
      "Woodwork Price Check",
      "",
      `Materials: ${formatCurrency(pricing.materialsCost)}`,
      `Supplies/consumables: ${formatCurrency(pricing.suppliesCost)}`,
      `Labor: ${pricing.laborHours.toFixed(1)} hours × ${formatCurrency(pricing.hourlyRate)}/hr = ${formatCurrency(pricing.laborCost)}`,
      `Overhead: ${inputs.overheadPercent}% = ${formatCurrency(pricing.overheadCost)}`,
      `Base cost: ${formatCurrency(pricing.baseCost)}`,
      `Profit margin: ${inputs.profitMarginPercent}% = ${formatCurrency(pricing.profitAmount)}`,
      "",
      `Friend discount: ${formatCurrency(pricing.friendPrice)}`,
      `Fair price: ${formatCurrency(pricing.fairPrice)}`,
      `Premium price: ${formatCurrency(pricing.premiumPrice)}`,
      "",
      "Pricing note: Friend discount still covers costs and labor. Fair price includes target profit. Premium price adds a market cushion for custom work, delivery friction, revisions, and risk.",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus("idle"), 1800);
    } catch {
      setCopyStatus("failed");
      window.setTimeout(() => setCopyStatus("idle"), 2400);
    }
  };

  return (
    <div className="bg-workshop min-h-screen">
      <Header />

      <main className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-12">
        <section aria-labelledby="pricing-form-title" className="rounded-3xl border border-amber-950/10 bg-white/86 p-5 shadow-soft backdrop-blur sm:p-7">
          <div className="mb-6">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.22em] text-amber-800">Project Inputs</p>
            <h2 id="pricing-form-title" className="text-2xl font-black tracking-tight text-stone-950 sm:text-3xl">
              Stop guessing. Price the job.
            </h2>
            <p className="mt-3 text-base leading-7 text-stone-700">
              Enter the real costs behind a shelf, table, cutting board, sign, cabinet part, or small custom build.
            </p>
          </div>

          <PricingForm values={inputs} onChange={handleInputChange} />

          <div className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-950">
            <strong>Rule:</strong> never price from material cost alone. Your time, tools, mistakes, sandpaper, glue, finish, wear, and profit all count.
          </div>
        </section>

        <section aria-labelledby="results-title" className="space-y-5">
          <div className="rounded-3xl border border-stone-950/10 bg-stone-950 p-5 text-white shadow-soft sm:p-7">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.22em] text-amber-300">Price Results</p>
                <h2 id="results-title" className="text-2xl font-black tracking-tight sm:text-3xl">
                  Three prices you can defend.
                </h2>
              </div>
              <Button onClick={copyBreakdown} ariaLabel="Copy full pricing breakdown">
                {copyStatus === "copied" ? "Copied" : copyStatus === "failed" ? "Copy Failed" : "Copy Breakdown"}
              </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <PriceDisplayCard
                label="Friend Discount"
                price={pricing.friendPrice}
                description="A safer low-end price that still covers cost and labor."
                tone="muted"
              />
              <PriceDisplayCard
                label="Fair Price"
                price={pricing.fairPrice}
                description="Your clean baseline quote with target profit included."
                tone="highlight"
              />
              <PriceDisplayCard
                label="Premium Price"
                price={pricing.premiumPrice}
                description="Use for custom work, rush jobs, delivery, and picky clients."
                tone="premium"
              />
            </div>
          </div>

          <BreakdownSummary pricing={pricing} profitMarginPercent={inputs.profitMarginPercent} overheadPercent={inputs.overheadPercent} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
