/**
 * Charge toutes les pages d'une liste (D105) : aucun plafond de résultats dans l'application.
 * Le processus principal sert des pages bornées (validées par Zod) ; on enchaîne les pages jusqu'à la
 * dernière, plus courte que `pageSize`.
 */
export async function loadAllPages<T>(
  fetchPage: (offset: number, limit: number) => Promise<T[]>,
  pageSize: number,
): Promise<T[]> {
  const all: T[] = [];
  for (;;) {
    const page = await fetchPage(all.length, pageSize);
    all.push(...page);
    if (page.length < pageSize) return all;
  }
}

/** Même principe pour les listes paginées par identifiant décroissant (`beforeId`). */
export async function loadAllBefore<T extends { id: number }>(
  fetchPage: (beforeId: number | undefined, limit: number) => Promise<T[]>,
  pageSize: number,
): Promise<T[]> {
  const all: T[] = [];
  for (;;) {
    const page = await fetchPage(all.at(-1)?.id, pageSize);
    all.push(...page);
    if (page.length < pageSize) return all;
  }
}
