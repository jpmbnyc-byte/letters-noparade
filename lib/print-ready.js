// How many of the 48 commands have prompts written for each volume (print/prompts_<volume>.py, counted from 1).
// An edition needs months × 4 commands, so 12 → 3 moons, 24 → 6 moons, 48 → 12 moons.
// Orders for an edition that isn't ready are held as "Needs attention" instead of going to the printer.
// test.mjs checks these numbers against the Python files, so update both together.
export const READY = { god: 48, future: 48, body: 48 };
