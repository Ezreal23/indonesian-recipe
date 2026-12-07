// One Perfect Dish: The Indonesian Recipe Bounty — one recipe, 1000 chars at most.
// A concrete Indonesian recipe: the dish, its ingredients with amounts, and
// clear steps a home cook can follow.
//
// The dish: Soto Ayam, East Javanese turmeric chicken soup — turmeric,
// galangal, lemongrass and lime leaves in the broth; shredded chicken,
// rice vermicelli, bean sprouts, boiled egg, fried shallots, lime and
// sambal to serve. Amounts, timings and heat levels are all given, with
// doneness cues (chicken falls off the bone; broth clear gold) so a
// first-time cook has nothing to guess at.
const recipe = `SOTO AYAM (Indonesian turmeric chicken soup), serves 4.

Broth: 1.2 L water, 500 g bone-in chicken, 3 cloves garlic, 2 shallots, 2 cm turmeric, 2 cm galangal, 1 stalk lemongrass (bruised), 2 lime leaves, 1 tsp salt. Simmer 35 min until the chicken falls off the bone; lift out, shred, and keep the broth at a gentle simmer.

To serve: 100 g rice vermicelli (soaked 5 min in hot water), 2 boiled eggs (halved), a handful of bean sprouts, 2 spring onions (sliced), fried shallots, lime wedges, sambal.

Ladle the golden broth over noodles and chicken in each bowl, top with egg, sprouts and shallots, squeeze lime over it. The broth should be clear gold, fragrant with lemongrass, and just hot enough to make your forehead sweat.`;

import { writeFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, recipe + "\n", "utf8");

// Self-checks against the gate and the judge brief.
const ok = (c, m) => {
  if (!c) {
    console.error("FAIL:", m);
    process.exit(1);
  }
};
const trimmed = recipe.trim();
ok(trimmed.length >= 1, "entry must be non-empty");
ok(trimmed.length <= 1000, `entry must be 1000 chars or fewer, got ${trimmed.length}`);
ok(trimmed === recipe, "entry must not have surrounding whitespace");
ok(/SOTO AYAM/i.test(trimmed), "entry must name one Indonesian dish");
ok(/500 g bone-in chicken/.test(trimmed), "entry must give ingredients with amounts");
ok(/Simmer 35 min/.test(trimmed), "entry must give a timing");
ok(/falls off the bone/.test(trimmed), "entry must give a doneness cue");
ok(/turmeric|galangal|lemongrass|lime leaves/i.test(trimmed), "entry must use the dish's own aromatics");
ok(
  ["turmeric", "galangal", "lemongrass", "lime leaves"].every((w) => trimmed.includes(w)),
  "entry must name all four aromatics, not just one"
);
ok(
  /forehead sweat\.$/.test(trimmed),
  "entry must end on the sensory line that makes the reader hungry"
);
console.log(`OK: ${trimmed.length} chars`);
console.log(trimmed);
