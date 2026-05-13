import { useMemo } from "react";
import { clampNumber, roundCurrency } from "../utils/mathHelpers.js";

export function usePricingCalculator(inputs) {
  return useMemo(() => {
    const materialsCost = clampNumber(inputs.materialsCost, 0, 100000);
    const suppliesCost = clampNumber(inputs.suppliesCost, 0, 100000);
    const laborHours = clampNumber(inputs.laborHours, 0, 10000);
    const hourlyRate = clampNumber(inputs.hourlyRate, 0, 10000);
    const overheadPercent = clampNumber(inputs.overheadPercent, 0, 300);
    const profitMarginPercent = clampNumber(inputs.profitMarginPercent, 0, 400);

    const directCost = materialsCost + suppliesCost;
    const laborCost = laborHours * hourlyRate;
    const overheadCost = (directCost + laborCost) * (overheadPercent / 100);
    const baseCost = directCost + laborCost + overheadCost;
    const profitAmount = baseCost * (profitMarginPercent / 100);

    const fairPrice = baseCost + profitAmount;
    const friendPrice = Math.max(baseCost, fairPrice * 0.85);
    const premiumPrice = fairPrice * 1.25;

    return {
      materialsCost: roundCurrency(materialsCost),
      suppliesCost: roundCurrency(suppliesCost),
      directCost: roundCurrency(directCost),
      laborHours,
      hourlyRate: roundCurrency(hourlyRate),
      laborCost: roundCurrency(laborCost),
      overheadPercent,
      overheadCost: roundCurrency(overheadCost),
      baseCost: roundCurrency(baseCost),
      profitAmount: roundCurrency(profitAmount),
      fairPrice: roundCurrency(fairPrice),
      friendPrice: roundCurrency(friendPrice),
      premiumPrice: roundCurrency(premiumPrice),
    };
  }, [inputs]);
}
