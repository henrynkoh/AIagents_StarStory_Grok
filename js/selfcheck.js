import { cases, channels } from "./cases.js";
import { korean } from "./korean.js";
import { blockers, buildDrafts, buildSheet, missingNumbers } from "./logic.js";

const failures = [];

function fail(message) {
  failures.push(message);
}

if (cases.length !== 11) fail(`expected 11 cases, found ${cases.length}`);
if (channels.length !== 9) fail(`expected 9 channels, found ${channels.length}`);

const names = cases.map((item) => item.company);
for (const required of ["Capchase", "Healthpath", "Minimal", "SaaStr", "Tuio", "CareGuide", "Nubank", "Hunter Douglas", "Cotopaxi", "Klarna", "Kalshi"]) {
  if (!names.includes(required)) fail(`missing case ${required}`);
}

for (const id of ["klarna", "kalshi"]) {
  const item = cases.find((entry) => entry.id === id);
  if (!item || item.swarmFit !== "low") fail(`${id} must stay low swarm fit`);
  if (!item.swarmNote.startsWith("Low swarm fit")) fail(`${id} swarm note must say Low swarm fit`);
}

const koKeys = ["problem", "jobs", "tools", "copy", "risks", "swarmNote", "confidenceNote"];

for (const item of cases) {
  const copy = korean[item.id];
  if (!copy) {
    fail(`missing Korean pass for ${item.id}`);
    continue;
  }
  for (const key of koKeys) {
    if (!copy[key] || !copy[key].trim()) fail(`empty Korean ${key} for ${item.id}`);
    if (/\d/.test(copy[key])) fail(`digit in Korean ${key} for ${item.id}`);
  }
  if (item.swarmFit === "low" && !copy.swarmNote.includes("낮은 스웜")) {
    fail(`Korean low-fit label missing for ${item.id}`);
  }

  for (const source of item.sources) {
    if (!source.title || !source.url || !source.sentence || !source.accessDate) {
      fail(`source card incomplete: ${source.id}`);
    }
    if (!/^https:\/\//.test(source.url)) fail(`url is not https: ${source.url}`);
  }

  const sheet = buildSheet(item, item.sources.map((source) => source.id));
  const blocks = blockers(sheet);
  if (blocks.length) fail(`${item.id} full pack blocked: ${blocks.map((block) => block.message).join(" | ")}`);

  for (const source of item.sources) {
    const alone = buildSheet(item, [source.id]);
    const aloneBlocks = blockers(alone);
    if (aloneBlocks.length) {
      fail(`${item.id} source ${source.id} blocked: ${aloneBlocks.map((block) => block.message).join(" | ")}`);
    }
  }

  for (const result of sheet.results) {
    const missing = missingNumbers(result.figure, result.sentence);
    if (missing.length) fail(`${item.id} figure not in sentence: ${result.figure} -> ${missing.join(", ")}`);
  }

  const drafts = buildDrafts(sheet, { badCut: false });
  if (drafts.length !== 9) fail(`${item.id} draft count ${drafts.length}`);
  for (const draft of drafts) {
    if (draft.warning) fail(`${item.id} ${draft.id} warning: ${draft.warning}`);
    if (draft.lengthNote && draft.body.includes(draft.lengthNote)) {
      fail(`${item.id} ${draft.id} length note leaked into the body`);
    }
    if (item.swarmFit === "low") {
      const needle = draft.lang === "ko" ? "낮은 스웜" : "Low swarm fit";
      if (!draft.body.includes(needle)) fail(`${item.id} ${draft.id} dropped the low swarm label`);
    }
  }

  const bad = buildDrafts(sheet, { badCut: true }).find((draft) => draft.id === "facebook");
  if (!bad?.warning || !bad.warning.includes("99")) fail(`${item.id} bad cut did not warn on 99`);
  const cleanOthers = buildDrafts(sheet, { badCut: true }).filter((draft) => draft.id !== "facebook");
  for (const draft of cleanOthers) {
    if (draft.warning) fail(`${item.id} ${draft.id} warned during a Facebook-only bad cut: ${draft.warning}`);
  }
}

const sample = buildSheet(cases[0], cases[0].sources.map((source) => source.id));
const broken = structuredClone(sample);
broken.results[0].sentence = "A sentence with no figure in it.";
const blocked = blockers(broken);
if (!blocked.some((block) => block.id === broken.results[0].id)) fail("cleared sentence did not block the figure");
broken.problem += " A secret 44% margin appeared.";
if (!blockers(broken).some((block) => block.message.includes("44"))) fail("prose 44% was not blocked");

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`ok: ${cases.length} cases, ${channels.length} channels, drafts carry no new numbers, bad cut warns`);
