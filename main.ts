import { mkdirSync, writeFileSync } from "node:fs";

// Sauvage at Home: one original DIY inspired-by recipe.
// Writes the recipe to /output/entry.txt and prints it to stdout.
const recipe = `Sauvage at Home — DIY Inspired-By Recipe (30 mL, ~20% EDP)

TOP: 12 drops Calabrian bergamot oil.
HEART: 8 drops lavender oil, 4 drops Sichuan pepper oil, 3 drops star anise oil.
BASE: 6 drops ambroxan 10% dilution, 5 drops vanilla absolute.

1. Add the oils to a clean 30 mL amber glass bottle in listed order and swirl gently for 30 seconds.
2. Macerate: cap tightly and rest in a cool, dark place for 4 weeks, shaking gently once a week.
3. Dilute: top up with perfumer's alcohol (95%) to 30 mL (about 25 mL) for ~20% EDP.
4. Rest 48 hours, then filter if cloudy and label the bottle with the blend date.

SAFETY: Patch test one drop on your inner arm and wait 24 hours before wearing. Bergamot is phototoxic: avoid sun on sprayed skin for 12 hours. Alcohol is highly flammable — keep away from flames and sparks, and mix with good ventilation. Store the bottle upright in a cool, dark place, out of reach of children and pets. Do not use on broken skin.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
process.stdout.write(recipe + "\n");
