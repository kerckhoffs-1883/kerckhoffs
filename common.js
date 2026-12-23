/*
 * Kerckhoffs — règles valables dans tous les pays.
 * Format : voir rules/registry.js.
 */
Kerckhoffs.ajouterCommun([
  {
    id: "email",
    label: "Email addresses",
    type: "EMAIL",
    re: /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g,
    exemples: { trouve: ["jean.exemple@example.ch"], ignore: ["Rue du Lac 12"] }
  },
  {
    // Dates written with spaces, as on identity and residence cards (« 11 09 2028 »). Four-digit years only.
    id: "date-espaces",
    label: "Dates written with spaces",
    type: "DATE",
    re: /(?<![\d.\/-])(?:0?[1-9]|[12]\d|3[01]) (?:0?[1-9]|1[0-2]) (?:1[89]|20)\d{2}(?![\d.\/-])/g,
    exemples: { trouve: ["11 09 2028", "19 01 1835"], ignore: ["1234 5678 9012", "CH12 3456 7890", "le 3 mai 2026"] }
  },
  {
    id: "longnum",
    label: "Long numbers (8 digits or more)",
    type: "NUMERO",
    re: /\b\d{8,}\b/g,
    exemples: { trouve: ["48291736"], ignore: ["1234567"] }
  }
]);
