// Midnight Brown-Butter Honey Toast — entry for The Midnight Toast Recipe Contest.
// One slice of bread, four ordinary pantry ingredients, five minutes, one pan.
// The program is deterministic: it always writes the same text to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Midnight Brown-Butter Honey Toast

Five minutes, one pan, and the kitchen smells like caramel.

One 1-cm slice of white bread, 1 tbsp salted butter, 1 tsp honey, a pinch of ground cinnamon, a pinch of flaky sea salt.

1. Melt the butter in a small pan over medium heat until it foams and smells nutty, about 2 minutes.
2. Lay the bread in, heat still on medium, and toast 1-2 minutes a side, until deep golden and crisp at the edges.
3. Slide it onto a plate, drizzle the honey, dust with cinnamon, finish with flaky salt. The salt turns the honey to toffee. Eat it warm, while the butter sings.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${join(outDir, "entry.txt")}`);
