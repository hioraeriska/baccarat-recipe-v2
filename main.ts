// Baccarat Rouge 540 home recipe v2 — blind slot ends 2026-12-12T12:13:17Z, deadline 2026-12-13T12:10Z.
// Entry program: writes the recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
// v2 revision: tournament champion is the Mandarin lab-protocol text (520 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "实验室配方，成品10克香精。备0.01克秤、棕色玻璃瓶、96%香水酒精（禁用异丙醇），向香料供应商购：龙涎酮、" +
  "琥珀木香基、弗吉尼亚雪松、冷杉香脂、沙巴茉莉净油、10%藏红花酊、龙涎香酊、甘蔗净油、10%橡苔净油。" +
  "称10.00克浓缩液：龙涎酮1.50、琥珀木2.00、雪松1.50、冷杉香脂1.00、茉莉0.60、藏红花酊1.40、" +
  "龙涎香酊0.50、甘蔗0.50、橡苔0.50、酒精0.50，合计10.00克。顺序：先以酒精溶龙涎酮，再加香脂、雪松、" +
  "橡苔、甘蔗，然后琥珀木、龙涎香、茉莉，藏红花最后，前调才明亮。藏红花与香脂只作痕量，琥珀撑起骨架，" +
  "正是原香的读法。避光18-22°C陈化21天，第一周每日摇匀。第7、21天试香纸检查：先藏红花微光，再洁净辐射的" +
  "琥珀，香脂仅为影子；若有药感即香脂过重，太尖锐可补甘蔗0.05克，太扁平补藏红花酊0.05克。" +
  "稀释：浓缩液2.00克+酒精8.00克=10克，20%香精，约100喷。静置7天，浑浊则过滤。橡苔已按10%稀释，" +
  "成品中仅0.1%，勿再加。先耳后试用24小时；每腕一喷约0.1毫升，勿揉搓，留香6-8小时。" +
  "无酒精灼感、连续两天气味一致即成熟。阴凉避光保存，标注日期与浓度，12个月内用完。";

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
