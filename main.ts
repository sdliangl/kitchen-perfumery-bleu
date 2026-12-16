// Kitchen Perfumery: Inspired-by Bleu de Chanel Perfume Recipe
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in
// for /output when running locally).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "Blue Hour, a kitchen perfume (makes 50 g)\nWeigh the oils: lemon 1.2 g, grapefruit 1.5 g, mint 0.3 g, ginger 0.9 g, cedarwood 1.8 g, sandalwood 1.2 g, incense 0.6 g (7.5 g total).\nMixing: put the cedarwood, sandalwood and incense in a clean glass bottle first, add the ginger and grapefruit, then the lemon and mint last. Swirl gently, then top up with 42.5 g perfumer's alcohol and cap tightly.\nMaceration: rest 14 days in a dark cupboard, shaking once a day; the citrus softens and the woods take over, like the original's dry-down.\nSafety: patch-test first - dab one drop on your inner arm, wait 24 hours, and skip it if the skin reddens or itches. Keep away from eyes and flames.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n');
console.log(entry);
