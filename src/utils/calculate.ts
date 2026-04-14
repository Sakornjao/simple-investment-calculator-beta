export const calculateFutureValue = (
    initial: number, 
    monthly: number, 
    rate: number, 
    years: number
): number => {
  const r = rate / 100;
  const t = years;

  if (r === 0) {
    return initial + monthly * 12 * years;
  }

  return (
    initial * Math.pow(1 + r, t) +
    monthly * ((Math.pow(1 + r, t) - 1) / r)
  );
};

export const generateYearlyData = (
  initial: number,
  monthly: number,
  rate: number,
  years: number
) => {
  const r = rate / 100;
  let total = initial;

  const data = [];

  for (let i = 1; i <= years; i++) {
    total = total * (1 + r) + monthly * 12;
    data.push({
      year: i,
      value: Math.round(total),
    });
  }

  return data;
};

export const calculateInflationAdjustedValue = (
  futureValue: number,
  inflationRate: number,
  years: number
): number => {
  const inflationMultiplier = Math.pow(1 + inflationRate / 100, years);
  return futureValue / inflationMultiplier;
};

export const calculateRealReturn = (
  nominalRate: number,
  inflationRate: number
): number => {
  return ((1 + nominalRate / 100) / (1 + inflationRate / 100) - 1) * 100;
};