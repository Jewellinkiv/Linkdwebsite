// Synthetic marketing examples only. No customer, store, or accounting records.
export const monthlyFixedCosts = 96_000;
export const contributionMargin = 0.42;
export const sampleMonths = [
  ["January", 180_000], ["February", 215_000], ["March", 225_000],
  ["April", 250_000], ["May", 270_000], ["June", 245_000],
  ["July", 230_000], ["August", 255_000], ["September", 280_000],
  ["October", 300_000], ["November", 410_000], ["December", 520_000],
].map(([month, sales]) => {
  const revenue = Number(sales);
  const merchandiseCost = Math.round(revenue * (1 - contributionMargin));
  const grossProfit = revenue - merchandiseCost;
  const operatingProfit = grossProfit - monthlyFixedCosts;
  return { month: String(month), sales: revenue, merchandiseCost, grossProfit, operatingProfit, margin: operatingProfit / revenue * 100 };
});
export const sampleAssociates = [
  { name: "Alex Rowan", sales: 110_000, compensation: 8_800 },
  { name: "Riley Stone", sales: 90_000, compensation: 8_200 },
  { name: "Morgan Vale", sales: 100_000, compensation: 9_000 },
].map(associate => {
  const grossProfit = Math.round(associate.sales * contributionMargin);
  return { ...associate, grossProfit, roi: grossProfit / associate.compensation, contribution: grossProfit - associate.compensation };
});
export const associateTotals = sampleAssociates.reduce((totals, row) => ({
  sales: totals.sales + row.sales, grossProfit: totals.grossProfit + row.grossProfit,
  compensation: totals.compensation + row.compensation, contribution: totals.contribution + row.contribution,
}), { sales: 0, grossProfit: 0, compensation: 0, contribution: 0 });
export function calculateBreakEven(fixedCosts: number, marginPercent: number, revenue = sampleMonths[9].sales) {
  const requiredSales = fixedCosts / (marginPercent / 100);
  const operatingProfit = revenue * marginPercent / 100 - fixedCosts;
  return { requiredSales, revenue, operatingProfit, safety: (revenue - requiredSales) / revenue * 100 };
}
export const demoMoney = (amount: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
export const demoCompact = (amount: number) => `${amount < 0 ? "−" : ""}$${Math.round(Math.abs(amount) / 1_000)}K`;
