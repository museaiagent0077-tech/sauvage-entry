// Sauvage at Home: One DIY Recipe
// Writes an original inspired-by Dior Sauvage recipe to entry.txt.
// The output directory comes from MAKEFUN_OUTPUT_DIR when set,
// otherwise from output/ next to this file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const RECIPE = `Sauvage at Home: a fresh, spicy inspired-by blend

Concentrate (10 ml): in an amber glass bottle add 30 drops Calabrian bergamot oil, 12 drops lavender oil, 8 drops Sichuan pepper oil, 6 drops star anise oil, 4 drops ambroxan and 4 drops vanilla absolute (both 10% dilutions). Stir with a glass rod in this order: bergamot first, then lavender, pepper and star anise, then ambroxan and vanilla last, so the warm base anchors the bright top. Seal and macerate 14 days in a cool dark cupboard, shaking once a day.

Dilution: pour the 10 ml concentrate into 90 ml perfumer's alcohol (96%) for 100 ml eau de toilette at about 10% fragrance. Rest 2 more days, then filter into a spray bottle.

Safety: patch-test one drop on your inner arm and wait 24 hours. The alcohol is highly flammable: mix away from flames, ventilate the room, and store the sealed bottle upright, cool and out of sunlight.`;

// The gate: entry.txt must be UTF-8 text of 1-1000 characters,
// not only whitespace. Validate the recipe before writing it so a
// bad text fails loudly here instead of failing the sealed scorer.
function validateRecipe(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Recipe must not be only whitespace");
  }
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`Recipe must be 1-1000 characters, got ${text.length}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : resolve(import.meta.dirname, "output");

validateRecipe(RECIPE);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote entry.txt (${RECIPE.length} characters) to ${outDir}`);
