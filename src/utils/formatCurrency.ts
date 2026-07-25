const USD_TO_INR_RATE = 83;

function roundToTwo(value: number) {
  return Math.round(value * 100) / 100;
}

function formatWithCommas(value: number) {
  const [integerPart, fractionPart] = value.toFixed(2).split(".");
  const integerWithCommas = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${integerWithCommas}.${fractionPart}`;
}

export function formatCurrency(amount: number, conversionRate = USD_TO_INR_RATE) {
  const inrValue = roundToTwo(amount * conversionRate);
  return `₹${formatWithCommas(inrValue)}`;
}