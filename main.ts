// A beginner DIY perfume recipe in the style of Black Opium's public notes:
// coffee, vanilla, jasmine, orange blossom, pear, pink pepper, patchouli,
// cedar. Exact grams for a 30 ml batch, plain vodka as the kitchen-friendly
// alcohol, 4 weeks maceration, and a patch test. The gate allows 1 to 1000
// characters; this recipe is checked at run time.
// The file is written with no trailing newline.
import * as fs from "node:fs";
import * as path from "node:path";

const recipe =
  "A 30 ml Black Opium-style perfume, made at home.\n" +
  "\n" +
  "Weigh out: perfumer\u2019s alcohol 21.5 g (plain vodka works); " +
  "coffee absolute 0.5 g; vanilla absolute 1.3 g; jasmine absolute 0.4 g; " +
  "orange blossom absolute 0.4 g; pear accord 0.3 g; pink pepper oil 0.2 g; " +
  "patchouli oil 0.4 g; cedarwood oil 0.5 g. 4.0 g oils, about 16%.\n" +
  "\n" +
  "1. Pour the alcohol into a 30 ml bottle, add the oils, swirl.\n" +
  "2. Cap it, shake a minute, then keep it 4 weeks in a dark cupboard, shaking once a week.\n" +
  "3. Chill overnight, then strain through a coffee filter.\n" +
  "\n" +
  "Patch test: one drop on your inner wrist, wait a day. If it reddens, add the same alcohol, retest. Never use on broken skin.";

const ceiling = 1000;
const n = [...recipe].length;
if (n < 1 || n > ceiling) {
  throw new Error(`recipe is ${n} characters; the gate allows 1 to ${ceiling}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), recipe, "utf8");
console.log(recipe);
console.error(`entry.txt: ${n} characters`);
