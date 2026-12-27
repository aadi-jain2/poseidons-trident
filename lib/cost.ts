// Constant charge per batch. Reusable fraction is conditional on retrieval.
// No salvage credit on the last batch. Collection costs apply to every batch.
export function estimate(values: number[]) {
  if (values.length !== 8 || values.some(v => !Number.isFinite(v) || v < 0)) return null;
  const [batches, charge, price, collected, reusable, handling, oil, benchmark] = values;
  if (!Number.isSafeInteger(batches) || batches < 1 || charge <= 0 || oil <= 0 ||
      collected > 100 || reusable > 100) return null;
  const returned = collected / 100 * (reusable / 100);
  const fresh = charge * (1 + (batches - 1) * (1 - returned));
  const material = fresh * price;
  const total = material + batches * handling;
  const unit = total / (oil * batches);
  const ceiling = benchmark * oil - material / batches;
  if (![fresh, material, total, unit, ceiling, oil * batches].every(Number.isFinite)) return null;
  return { fresh, material, total, unit, ceiling };
}
