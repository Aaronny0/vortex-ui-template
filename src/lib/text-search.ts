// Recherche tolérante des listes déroulantes : accents, casse, espaces et ponctuation ignorés ; la saisie est découpée en
// morceaux qui doivent tous apparaître (« ip 15 pro » trouve « iPhone 15 Pro », « a55 » trouve « Samsung · Galaxy A55 »).

const fold = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('fr');
const words = (value: string) => fold(value).split(/[^\p{L}\p{N}]+/u).filter(Boolean);

/** Forme compacte d'un texte : sans accents, casse, espaces ni ponctuation (« Galaxy A55 » → « galaxya55 »). */
export function searchKey(value: string) {
  return words(value).join('');
}

/**
 * Pertinence d'un libellé pour une saisie : 0 si un morceau manque, sinon entre 0,5 et 1. Les morceaux qui commencent un
 * mot du libellé comptent davantage (« 15 » classe « iPhone 15 » avant « Galaxy A15 »). Saisie vide : tout correspond.
 */
export function searchScore(query: string, text: string) {
  const tokens = words(query);
  if (!tokens.length) return 1;
  const compact = searchKey(text);
  if (!tokens.every((token) => compact.includes(token))) return 0;
  const textWords = words(text);
  const starts = tokens.filter((token) => textWords.some((word) => word.startsWith(token))).length;
  return 0.5 + (0.5 * starts) / tokens.length;
}
