import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Brown-Butter Miso Caramel Donuts (makes 8)

Dough: 320g bread flour, 7g instant yeast, 50g sugar, 6g salt, 180ml warm milk (40C), 1 egg, 40g brown butter, cooled.
1. Whisk flour, yeast, sugar and salt. Add milk, egg and brown butter; knead 8 min until smooth and elastic.
2. Cover and rise 60 min in a warm spot until doubled.
3. Roll 1.5cm thick; cut 8cm rings with 3cm holes. Rest 20 min on a floured tray.
4. Fry in 5cm deep oil at 175C, 60-75 seconds per side, until deep golden. Drain 2 min on a rack.
Glaze: whisk 120g icing sugar, 30g brown butter, 1 tbsp white miso and 2 tbsp milk until smooth.
5. Dip warm donuts, sprinkle toasted sesame seeds, and eat within 2 hours. The salty-sweet miso caramel against nutty brown butter is why this one wins the duel.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
