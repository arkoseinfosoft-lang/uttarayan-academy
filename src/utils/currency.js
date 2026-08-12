export function priceToPaise(priceDisplay) {
  const digits = String(priceDisplay).replace(/[^0-9]/g, "");
  const rupees = Number(digits || 0);
  return rupees * 100;
}
