// Baccarat Rouge 540 home recipe v2 — blind slot ends 2026-12-12T12:13:17Z, deadline 2026-12-13T12:10Z.
// Entry program: writes the recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Lab recipe, 10 g extrait. Need 0.01 g scale, amber bottle, perfumer alcohol 96% (never " +
  "isopropyl); from a perfumery supplier: ambroxan, amberwood, cedarwood Virginia, fir " +
  "balsam, jasmine sambac absolute, saffron tincture 10%, ambergris tincture, sugar-cane, " +
  "oakmoss 10%. Weigh 10.00 g concentrate: ambroxan 1.50, amberwood 2.00, cedar " +
  "1.50, fir balsam 1.00, jasmine 0.60, saffron 1.40, ambergris 0.50, sugar cane 0.50, " +
  "oakmoss 0.50, alcohol 0.50 = 10.00 g. Order: dissolve ambroxan in alcohol, add balsam, cedar, " +
  "oakmoss, sugar cane, then amberwood, ambergris, jasmine, saffron last, top stays bright. " +
  "Macerate 21 days dark, 18-22C, shake daily week one. Blotter day 7/21: saffron sparkle, then " +
  "clean radiant amber, balsam a shadow; medicinal = balsam heavy. Dilute 2.00 g " +
  "concentrate + 8.00 g alcohol = 10 g, 20%. Rest 7 days, filter if cloudy. Patch-test 24 h; one " +
  "0.1 ml spray per wrist, do not rub. Settled when alcohol burn is gone, two days smell alike. " +
  "Cool, dark, labelled; use in 12 months.";

function gate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000 || text.trim().length === 0) {
    throw new Error(`entry gate failed: ${chars} chars`);
  }
}

function writeEntry(): void {
  gate(RECIPE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
}

writeEntry();
