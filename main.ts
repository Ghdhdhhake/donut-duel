// Donut Duel entry writer.
// Builds the recipe text line by line and saves it as entry.txt
// in the output directory the harness provides.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe, kept as separate lines so each part stays easy to edit.
const recipeLines: string[] = [
  "Brown-Butter Miso Caramel Donuts (makes 8)",
  "",
  "Dough: 320g bread flour, 7g instant yeast, 50g sugar, 6g salt, 180ml warm milk (40C), 1 egg, 40g brown butter, cooled.",
  "1. Whisk flour, yeast, sugar and salt. Add milk, egg and brown butter; knead 8 min until smooth and elastic.",
  "2. Cover and rise 60 min in a warm spot until doubled.",
  "3. Roll 1.5cm thick; cut 8cm rings with 3cm holes. Rest 20 min on a floured tray.",
  "4. Fry in 5cm deep oil at 175C, 60-75 seconds per side, until deep golden. Drain 2 min on a rack.",
  "Glaze: whisk 120g icing sugar, 30g brown butter, 1 tbsp white miso and 2 tbsp milk until smooth.",
  "5. Dip warm donuts, sprinkle toasted sesame seeds, and eat within 2 hours. The salty-sweet miso caramel against nutty brown butter is why this one wins the duel.",
];

const entryText = recipeLines.join("\n");

// The gate wants 1 to 1000 characters, so refuse to write anything outside
// that range instead of shipping an entry the judge will never see.
if (entryText.length < 1 || entryText.length > 1000) {
  throw new Error(`Entry is ${entryText.length} characters; the gate allows 1 to 1000.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryText, "utf8");
console.log(`Wrote ${entryText.length} characters to ${join(outputDir, "entry.txt")}`);
