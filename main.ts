// A kitchen-table sandalwood perfume for first-time blenders.
// Emits one short recipe card; no dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

type Part = { note: string; material: string; grams: number };

// Concentrate first (18.0 g), carrier last. The balance leans creamy
// sandalwood and powdery iris over dry cedar, with cardamom up top
// and a leathery papyrus-amber base underneath.
const concentrate: Part[] = [
  { note: "sandalwood", material: "Javanol sandalwood", grams: 4.2 },
  { note: "cedar", material: "Atlas cedarwood", grams: 3.0 },
  { note: "ambrox", material: "Ambroxan", grams: 2.4 },
  { note: "iris", material: "orris butter 10% (iris)", grams: 2.2 },
  { note: "violet", material: "beta-ionone (violet)", grams: 1.6 },
  { note: "sheer wood", material: "Iso E Super", grams: 1.4 },
  { note: "leather", material: "leather accord", grams: 1.3 },
  { note: "papyrus", material: "cypriol (papyrus)", grams: 1.1 },
  { note: "cardamom", material: "cardamom", grams: 0.8 },
];
const carrierGrams = 82.0; // perfumer's alcohol

const concentrateTotal = concentrate.reduce((s, p) => s + p.grams, 0);
const batchTotal = concentrateTotal + carrierGrams;
if (Math.abs(batchTotal - 100) > 1e-9) {
  throw new Error(`batch adds to ${batchTotal} g, expected 100.0 g`);
}

const shoppingList = concentrate
  .map((p) => `${p.material} ${p.grams.toFixed(1)}g`)
  .join(", ");

const card = [
  "Kitchen Santal — beginner sandalwood perfume (100.0g, ~18% oils)",
  `Weigh (0.01g scale): perfumer's alcohol ${carrierGrams.toFixed(1)}g; ${shoppingList}.`,
  "1) In a glass beaker, cover the Ambroxan and thick oils with a splash of alcohol; stand in lukewarm water (never a flame) and swirl until clear.",
  "2) Stir in the remaining oils, then the rest of the alcohol. Funnel into an amber spray bottle, cap, label with the date.",
  "3) Cure 3-4 weeks dark and cool, shaking gently every few days; blotter-test weekly. Cloudy? Chill overnight, filter through coffee paper.",
  "Safety: patch-test one spray inside the elbow, wait a day, stop if itchy/red. Ethanol is flammable — keep from heat, eyes, children. Stay under each supplier's IFRA leave-on limit; lowest wins. Homage to familiar notes, not the original.",
].join("\n");

if (card.trim().length === 0 || card.length > 1000) {
  throw new Error(`recipe card is ${card.length} characters; limit is 1000`);
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR || join(scriptDir, "output");

try {
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), card, "utf8");
} catch {
  const fallbackDir = join(scriptDir, "output");
  mkdirSync(fallbackDir, { recursive: true });
  writeFileSync(join(fallbackDir, "entry.txt"), card, "utf8");
}

console.log(`wrote entry.txt (${card.length} chars, ${batchTotal.toFixed(1)}g batch)`);
