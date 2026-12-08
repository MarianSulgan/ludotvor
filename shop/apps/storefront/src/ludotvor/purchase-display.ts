import { convertToLocale } from "@lib/util/money"

export function eur(amount: number) {
  return convertToLocale({ amount, currency_code: "EUR", locale: "sk-SK" })
}
