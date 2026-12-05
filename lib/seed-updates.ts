// Keep these revisions aligned with the browser database version. They let an
// older collection receive only new additions, without restoring deleted items.
export const SEED_REVISION = 16;

const additions = [
  { revision: 2, first: 22, last: 26 },
  { revision: 3, first: 27, last: 42 },
  { revision: 5, first: 43, last: 61 },
  { revision: 6, first: 62, last: 66 },
  { revision: 8, first: 67, last: 69 },
  { revision: 9, first: 70, last: 75 },
  { revision: 10, first: 76, last: 112 },
  { revision: 11, first: 113, last: 147 },
  { revision: 13, first: 148, last: 149 },
  { revision: 14, first: 150, last: 157 },
  { revision: 15, first: 158, last: 160 },
];

export function seedIdsAddedAfter(revision: number): Set<string> {
  const ids = new Set<string>();
  for (const group of additions) {
    if (group.revision <= revision) continue;
    for (let n = group.first; n <= group.last; n++) {
      ids.add(`pdf-${String(n).padStart(2,"0")}`);
    }
  }
  return ids;
}

// Status changes are separate from additions so removed puzzles stay removed.
const completionUpdates = [
  { revision: 4, ids: ["pdf-22", "pdf-23", "pdf-24", "pdf-26", "pdf-41"] },
  { revision: 9, ids: ["pdf-32", "pdf-38"] },
];

export function seedCompletionIdsUpdatedAfter(revision: number): Set<string> {
  return new Set(completionUpdates.filter(update => update.revision > revision).flatMap(update => update.ids));
}

// Change the old imported count only; preserve any other count entered by the owner.
const pieceUpdates = [
  { revision: 12, id: "pdf-97", oldLabel: "1000", oldTotal: 1000 },
];

export function seedPieceUpdatesAfter(revision: number) {
  return pieceUpdates.filter(update => update.revision > revision);
}

// Update the PDF's previous theme only if the owner has not changed it.
const themeUpdates = [
  { revision: 16, id: "pdf-136", oldThemes: ["Hiver"] },
  { revision: 16, id: "pdf-28", oldThemes: ["Printemps"] },
  { revision: 16, id: "pdf-130", oldThemes: ["Hiver"] },
  { revision: 16, id: "pdf-83", oldThemes: ["Noël"] },
  { revision: 16, id: "pdf-45", oldThemes: ["Printemps"] },
  { revision: 16, id: "pdf-33", oldThemes: ["Halloween"] },
  { revision: 16, id: "pdf-39", oldThemes: ["Hiver", "Printemps"] },
  { revision: 16, id: "pdf-92", oldThemes: ["Hiver"] },
  { revision: 16, id: "pdf-154", oldThemes: ["Automne"] },
  { revision: 16, id: "pdf-29", oldThemes: ["Halloween"] },
];

export function seedThemeUpdatesAfter(revision: number) {
  return themeUpdates.filter(update => update.revision > revision);
}

// Removed titles are archived before they disappear from the collection.
const removals = [
  { revision: 5, id: "pdf-12", title: "Lady and Trump", brand: "Schmidt" },
  { revision: 5, id: "pdf-15", title: "The Little Mermaid", brand: "Schmidt" },
  { revision: 5, id: "pdf-16", title: "Peter pan’s Never Land", brand: "Schmidt" },
  { revision: 5, id: "pdf-17", title: "Beauty and the Beast Dancing in the moonlight", brand: "Schmidt" },
  { revision: 5, id: "pdf-18", title: "Mickey and Minnie Sweetheart Cove", brand: "Schmidt" },
  { revision: 5, id: "pdf-20", title: "101 Dalmatians", brand: "Schmidt" },
  { revision: 12, id: "pdf-13", title: "Tangled", brand: "Schmidt" },
  { revision: 12, id: "pdf-19", title: "Geppetto’s Pinocchio", brand: "Schmidt" },
];

export function seedRemovalsAfter(revision: number) {
  return removals.filter(item => item.revision > revision);
}
