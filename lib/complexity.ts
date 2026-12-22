export type ComplexityTone = "constant" | "log" | "linear" | "high";

/**
 * Buckets a Big-O string into a colour tone:
 *   constant -> green  (O(1), O(α(n)))
 *   log      -> blue   (O(log n), O(log(hi - lo)))
 *   linear   -> yellow (O(n), O(L), O(V + E), O(k))
 *   high     -> orange (O(n log n), O(n²), O(2^n), O(n!))
 */
export function complexityTone(value: string): ComplexityTone {
  const v = value.replace(/\s+/g, "").toLowerCase();
  if (v === "o(1)" || v.includes("α")) return "constant";
  if (/^o\(log/.test(v)) return "log";
  if (/(nlog|log.*·|\^|²|³|n!|n·|·n)/.test(v)) return "high";
  return "linear";
}

export const TONE_CLASS: Record<ComplexityTone, string> = {
  constant: "text-easy bg-easy/10 border-easy/25",
  log: "text-sky-300 bg-sky-400/10 border-sky-400/25",
  linear: "text-medium bg-medium/10 border-medium/25",
  high: "text-orange-300 bg-orange-400/10 border-orange-400/25",
};
