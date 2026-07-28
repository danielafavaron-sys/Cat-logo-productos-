import { Currency } from "../types";

export const EXCHANGE_RATES: Record<Currency, { rate: number; symbol: string; prefix: string }> = {
  USD: { rate: 1, symbol: "$", prefix: "USD" },
  COP: { rate: 4150, symbol: "$", prefix: "COP" },
  EUR: { rate: 0.92, symbol: "€", prefix: "EUR" }
};

export function formatPrice(priceInUSD: number, currency: Currency): string {
  const config = EXCHANGE_RATES[currency] || EXCHANGE_RATES.USD;
  const converted = priceInUSD * config.rate;

  if (currency === "COP") {
    return `${config.symbol} ${Math.round(converted).toLocaleString("es-CO")} COP`;
  }
  
  if (currency === "EUR") {
    return `${converted.toFixed(2).replace(".", ",")} € EUR`;
  }

  return `$${converted.toFixed(2)} USD`;
}
