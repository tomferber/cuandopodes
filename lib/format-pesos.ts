const pesosFormat = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

/** Turns a whole number of pesos into text, such as 15000 into "$ 15.000". */
export function formatPesos(pesos: number): string {
  return pesosFormat.format(pesos);
}
