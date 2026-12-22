// One packet, one genius upgrade, final-round rewrite.
// Round one placed 4705 of 4868, round two 2646 of 5652.
// Sixteen candidates were written and tasted on paper.
// Chili crisp peanut sauce was good, not genius.
// Genius means a technique hiding in plain sight.
// Egg yolk plus mayonnaise emulsifies like carbonara.
// Hot noodle water loosens it to a glossy sauce.
// Black pepper cuts the richness at the finish.
// Scallion greens add the fresh top note.
// No extra packet, no shopping trip required.
// One bowl, one whisk, ninety seconds total.
// Silky, peppery, restaurant-grade is the close.
// The upgrade is texture, not just flavour.
// Serve immediately; emulsion waits for nobody.
// Revision two: carbonara emulsion replaces chili sauce.
// Final check: one line, technique first, flavour second.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Whisk an egg yolk with a spoonful of mayonnaise, black pepper and a splash of hot noodle water into a glossy carbonara-style emulsion, toss the drained noodles through it off the heat, and shower with scallion greens: silky, peppery, restaurant-grade.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
