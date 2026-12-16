import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const recipe = [
  "Kitchen Bleu, inspired by Bleu de Chanel (10 g batch):",
  "Grapefruit oil 0.30 g, lemon oil 0.15 g, mint oil 0.05 g,",
  "ginger oil 0.10 g, jasmine absolute 0.10 g, nutmeg oil 0.05 g,",
  "cedarwood oil 0.30 g, sandalwood oil 0.20 g, vetiver 0.10 g,",
  "labdanum 0.15 g, perfumer's alcohol 8.50 g (15% fragrance).",
  "Mix oils in glass, stir 2 minutes, add alcohol slowly,",
  "seal, shake daily, mature 14 days in a dark cupboard,",
  "then rest 3 more days before bottling. Patch test first:",
  "dab diluted scent inside the elbow, wait 24 hours, and",
  "skip it if redness or itching appears. Keep away from",
  "eyes, flames, children, and broken or irritated skin.",
].join("\n");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log(`Bottled a ${recipe.length}-character recipe into entry.txt`);
