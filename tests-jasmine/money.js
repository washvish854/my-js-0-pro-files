// Converts cents into a formatted dollar string
export function formatCurrency(priceCents) {
  // Divide by 100, round if needed, and format with 2 decimals
  return (Math.round(priceCents) / 100).toFixed(2);
}

// Optional: if you want to allow default import
export default formatCurrency;
