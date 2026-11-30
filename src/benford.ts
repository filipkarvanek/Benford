export function firstDigit(value: number): number | null {
  const abs = Math.abs(value);
  if (!Number.isFinite(abs) || abs === 0) return null;

  return Number(abs.toExponential()[0]);
}

export function countFirstDigits(values: number[]): number[] {
  const counts = new Array(9).fill(0);

  for (const value of values) {
    const digit = firstDigit(value);
    if (digit !== null) {
      counts[digit - 1]++;
    }
  }

  return counts;
}

export function benfordExpected(): number[] {
  return [1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => Math.log10(1 + 1 / d));
}