import { cases, channels, getCase } from "./cases.js";
import {
  blockers,
  buildDrafts,
  buildSheet,
  canApprove,
  charCount,
  esc,
  fitLabel,
} from "./logic.js";

const KEY = "source-desk-v1";
const VIEWS = ["collect", "pack", "facts", "drafts", "approve"];

function freshState() {
  return {
    view: "collect",
    query: "",
    fit: "all",
    openId: "capchase",
    pins: [],
    episodeId: null,
    sheet: null,
    dirty: false,
    stale: false,
    locked: false,
    approvals: {},
    badCut: false,
    checked: {},
    nextPoints: [],
    confirmReset: false,
    flash: "",
    focusResult: null,
  };
}

let state = freshState();

function caseOfSource(sourceId) {
  return cases.find((item) => item.sources.some((source) => source.id === sourceId)) || null;
}

function visibleCases() {
  const query = state.query.trim().toLowerCase();
  return cases.filter((item) => {
    if (state.fit !== "all" && item.swarmFit !== state.fit) return false;
    if (!query) return true;
    const blob = [
      item.company,
      item.title,
      item.sector,
      item.country,
      item.problem,
      item.jobs,
      item.tools,
      item.swarmNote,
      item.confidenceNote,
      ...item.sources.flatMap((source) => [source.title, source.url, source.sentence]),
      ...item.results.map((result) => result.figure),
    ].join("\n").toLowerCase();
    return blob.includes(query);
  });
}

function highlight(text, query) {
  const safe = esc(text);
  const needle = query.trim();
  if (!needle) return safe;
  const pattern = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return safe.replace(new RegExp(pattern, "gi"), (match) => `<mark>${match}</mark>`);
}

function extLink(url) {
  const clean = String(url || "").trim();
  if (!/^https:\/\//i.test(clean)) return `<span class="url">${esc(clean)}</span>`;
  return `<a class="url" href="${esc(clean)}" target="_blank" rel="noreferrer">${esc(clean)}</a>`;
}

function stamp(fit) {
  const tone = fit === "low" ? "low" : fit === "high" ? "high" : "mid";
  return `<span class="stamp ${tone}">${esc(fitLabel(fit))}</span>`;
}

function pacific(iso) {
  return `${new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso))} Pacific`;
}

function statusText() {
  const ready = Object.keys(state.approvals).length;
  if (ready > 0) return `${ready} ready to publish · not sent`;
  if (state.locked) return "Facts locked · not cleared to publish";
  if (state.pins.length) return "Source packed";
  return "Nothing pinned";
}

function episodeLabel() {
  if (!state.episodeId) return "No episode picked";
  const item = getCase(state.episodeId);
  return item ? `${item.company} · not cleared` : "No episode picked";
}

function currentDrafts() {
  if (!state.locked || !state.sheet) return [];
  return buildDrafts(state.sheet, { badCut: state.badCut });
}

function syncOpenToVisible() {
  const shown = visibleCases();
  if (!shown.length) state.openId = "";
  else if (!shown.some((item) => item.id === state.openId)) state.openId = shown[0].id;
}

function paintHits() {
  const hits = document.querySelector("#hits");
  if (hits) hits.innerHTML = hitsHtml();
  const count = document.querySelector("#hit-count");
  if (count) count.textContent = hitCountText();
  const detail = document.querySelector(".detail");
  if (detail) detail.outerHTML = detailHtml();
}

function hitCountText() {
  const shown = visibleCases().length;
  return `${shown} of ${cases.length} source cards`;
}

function pinButton(sourceId) {
  const pinned = state.pins.includes(sourceId);
  const disabled = state.locked ? "disabled" : "";
  return `<button type="button" class="btn" data-action="pin" data-id="${esc(sourceId)}" aria-pressed="${pinned}" ${disabled}>${pinned ? "Pinned" : "Pin"}</button>`;
}

function hitsHtml() {
  const items = visibleCases();
  if (!items.length) {
    return `<p class="banner">No card matches that search. The desk only holds the 11 filed cases.</p>`;
  }
  return items.map((item) => {
    const source = item.sources[0];
    const extra = item.sources.length > 1 ? `<p class="sub">${item.sources.length} sources on this card.</p>` : "";
    return `
      <article class="hit">
        <div class="hit-top">
          <p class="index">${esc(item.index)}</p>
          <div class="badge-row">
            ${stamp(item.swarmFit)}
            <span class="stamp quiet">${esc(item.confidence)} confidence</span>
          </div>
        </div>
        <button type="button" class="title-btn" data-action="open" data-id="${esc(item.id)}">
          <h3>${highlight(item.company, state.query)}</h3>
        </button>
        <p class="sub">${highlight(item.title, state.query)}</p>
        <span class="field-label">Title</span>
        <p>${esc(source.title)}</p>
        <span class="field-label">URL</span>
        <p>${extLink(source.url)}</p>
        <span class="field-label">Source sentence</span>
        <blockquote class="sentence">${highlight(source.sentence, state.query)}</blockquote>
        <span class="field-label">Accessed</span>
        <p>${esc(source.accessDate)}</p>
        ${extra}
        <div class="row-actions">
          <button type="button" class="btn" data-action="open" data-id="${esc(item.id)}">Open card</button>
          ${pinButton(source.id)}
          <button type="button" class="btn btn-solid" data-action="use" data-id="${esc(item.id)}" ${state.locked ? "disabled" : ""}>Pin all and use this case</button>
        </div>
      </article>`;
  }).join("");
}

function detailHtml() {
  const item = getCase(state.openId);
  if (!item) {
    return `<aside class="detail"><p>Open a card. Pin a source into the pack. The fact sheet uses only the pinned lines.</p></aside>`;
  }
  const sources = item.sources.map((source) => {
    const figures = item.results
      .filter((result) => result.sourceId === source.id)
      .map((result) => `<li>${esc(result.figure)} <span class="stamp quiet">${esc(result.kind)}</span></li>`)
      .join("");
    return `
      <div class="source-block">
        <span class="field-label">Title</span>
        <p>${esc(source.title)}</p>
        <span class="field-label">URL</span>
        <p>${extLink(source.url)}</p>
        <span class="field-label">Source sentence</span>
        <blockquote class="sentence">${esc(source.sentence)}</blockquote>
        <span class="field-label">Accessed</span>
        <p>${esc(source.accessDate)}</p>
        <span class="field-label">Published</span>
        <p>${esc(source.published)}</p>
        ${figures ? `<span class="field-label">Figures on this sentence</span><ul>${figures}</ul>` : `<p class="sub">No separate figure is filed on this page.</p>`}
        ${pinButton(source.id)}
      </div>`;
  }).join("");
  return `
    <aside class="detail">
      <p class="index">${esc(item.index)}</p>
      <div class="badge-row">
        ${stamp(item.swarmFit)}
        <span class="stamp quiet">${esc(item.confidence)} confidence</span>
      </div>
      <h3>${esc(item.company)}</h3>
      <p class="sub">${esc(item.title)}</p>
      <p>${esc(item.sector)}</p>
      <p class="sub">${esc(item.country)}</p>
      <blockquote class="sentence">${esc(item.swarmNote)}</blockquote>
      <p>${esc(item.confidenceNote)}</p>
      ${sources}
      <div class="row-actions">
        <button type="button" class="btn btn-solid" data-action="use" data-id="${esc(item.id)}" ${state.locked ? "disabled" : ""}>Pin all and use this case</button>
      </div>
    </aside>`;
}

function collectHtml() {
  const chips = [
    ["all", "All 11"],
    ["high", "High swarm fit"],
    ["medium", "Medium swarm fit"],
    ["low", "Low swarm fit"],
  ].map(([id, label]) => `
    <button type="button" class="chip" data-action="fit" data-fit="${id}" aria-pressed="${state.fit === id}">${label}</button>
  `).join("");
  return `
    <section>
      <h2>Collect</h2>
      <p class="lede">Search the filed cards. Each row is a source: title, URL, one source sentence, and the access date. Pin a source, or open the card. Nothing is fetched live.</p>
      <div class="omnibox">
        <input id="q" type="search" placeholder="Search a company, a job, or a tool" value="${esc(state.query)}" autocomplete="off">
        <button type="button" class="btn btn-solid" data-action="focus-search">Search</button>
      </div>
      <div class="filters">${chips}</div>
      <p class="sub">Low swarm fit stays on Klarna and Kalshi, and on Cotopaxi until a second source describes the jobs. Do not narrate Klarna or Kalshi as a swarm.</p>
      <div class="collect">
        <div>
          <p class="hit-count" id="hit-count">${esc(hitCountText())}</p>
          <div id="hits">${hitsHtml()}</div>
        </div>
        ${detailHtml()}
      </div>
    </section>`;
}

function packHtml() {
  const groups = cases
    .map((item) => ({ item, sources: item.sources.filter((source) => state.pins.includes(source.id)) }))
    .filter((group) => group.sources.length);
  const lockedNote = state.locked
    ? `<p class="banner warn">The fact sheet is locked. Unlock it before you change the pack.</p>`
    : "";
  if (!groups.length) {
    return `
      <section>
        <h2>Source pack</h2>
        ${lockedNote}
        <p class="banner">Nothing is pinned. Pin a source from Collect. The pack is the only input to the fact sheet.</p>
        <button type="button" class="btn" data-action="nav" data-view="collect">Back to collect</button>
      </section>`;
  }
  const body = groups.map(({ item, sources }) => {
    const current = state.episodeId === item.id;
    const rows = sources.map((source) => `
      <div class="source-block">
        <span class="field-label">Title</span>
        <p>${esc(source.title)}</p>
        <span class="field-label">URL</span>
        <p>${extLink(source.url)}</p>
        <span class="field-label">Source sentence</span>
        <blockquote class="sentence">${esc(source.sentence)}</blockquote>
        <span class="field-label">Accessed</span>
        <p>${esc(source.accessDate)}</p>
        ${pinButton(source.id)}
      </div>`).join("");
    return `
      <article class="pack-group">
        <div class="hit-top">
          <h3>${esc(item.company)}</h3>
          ${stamp(item.swarmFit)}
        </div>
        <p class="sub">${esc(item.title)}</p>
        ${current ? `<p class="ready">This is the episode</p>` : ""}
        ${rows}
        <button type="button" class="btn btn-solid" data-action="episode" data-id="${esc(item.id)}" ${state.locked ? "disabled" : ""}>${current ? "Reload this episode" : "This is the episode"}</button>
      </article>`;
  }).join("");
  return `
    <section>
      <h2>Source pack</h2>
      <p class="lede">Pinned sources only. Pick the case for this episode. oh henry makes that pick. The desk does not publish it.</p>
      ${lockedNote}
      ${body}
    </section>`;
}

function field(label, key, value) {
  return `
    <label class="stack">
      <span class="field-label">${label}</span>
      <textarea data-field="${key}">${esc(value || "")}</textarea>
    </label>`;
}

function blockerInner(blocks) {
  if (state.stale) {
    return `<p class="banner warn">The pack changed after these edits. Reload the fact sheet before you lock it. Reload drops the edits.</p>`;
  }
  if (!blocks.length) {
    return `<p class="banner ok">Outcome Checker: every number on this sheet is in a pinned source sentence.</p>`;
  }
  const items = blocks.map((block) => `<li>${esc(block.message)}</li>`).join("");
  return `<div class="banner warn"><p>Outcome Checker blocked the lock.</p><ul>${items}</ul></div>`;
}

function resultEditor(result, blocked) {
  const options = ["result", "estimate", "forecast"].map((kind) => (
    `<option value="${kind}" ${result.kind === kind ? "selected" : ""}>${kind}</option>`
  )).join("");
  return `
    <article class="result ${blocked ? "is-blocked" : ""}" data-id="${esc(result.id)}" data-kind="${esc(result.kind)}">
      <label class="stack">
        <span class="field-label">Figure</span>
        <input type="text" data-field="result" data-key="figure" data-id="${esc(result.id)}" data-focus="${esc(result.id)}" value="${esc(result.figure)}">
      </label>
      <label class="stack">
        <span class="field-label">Kind</span>
        <select data-field="result" data-key="kind" data-id="${esc(result.id)}">${options}</select>
      </label>
      <label class="stack">
        <span class="field-label">Source sentence</span>
        <textarea data-field="result" data-key="sentence" data-id="${esc(result.id)}">${esc(result.sentence)}</textarea>
      </label>
      <label class="stack">
        <span class="field-label">URL</span>
        <input type="url" data-field="result" data-key="url" data-id="${esc(result.id)}" value="${esc(result.url)}" spellcheck="false">
      </label>
      <label class="stack">
        <span class="field-label">Accessed</span>
        <input type="text" data-field="result" data-key="accessDate" data-id="${esc(result.id)}" value="${esc(result.accessDate)}">
      </label>
      <label class="stack">
        <span class="field-label">Note</span>
        <input type="text" data-field="result" data-key="note" data-id="${esc(result.id)}" value="${esc(result.note || "")}">
      </label>
      <button type="button" class="btn" data-action="remove-result" data-id="${esc(result.id)}">Remove this line</button>
    </article>`;
}

function factsHtml() {
  if (!state.episodeId || !state.sheet) {
    return `
      <section>
        <h2>Fact sheet</h2>
        <p class="banner">Pin a source and choose the episode. The sheet is filled from that pack, not from memory.</p>
        <button type="button" class="btn" data-action="nav" data-view="collect">Go to collect</button>
      </section>`;
  }
  const sheet = state.sheet;
  const blocks = blockers(sheet);
  if (state.locked) return lockedFacts(sheet);
  const blockedIds = new Set(blocks.map((block) => block.id));
  const results = sheet.results.map((result) => resultEditor(result, blockedIds.has(result.id))).join("");
  const lockDisabled = state.stale || blocks.length > 0;
  return `
    <section>
      <h2>Fact sheet</h2>
      <p class="lede">${esc(sheet.company)}. ${esc(sheet.title)}. Lock this before any channel draft. A number with no source sentence stays blocked.</p>
      <div class="badge-row">
        ${stamp(sheet.swarmFit)}
        <span class="stamp quiet">${esc(sheet.confidence)} confidence</span>
        ${state.dirty ? `<span class="stamp quiet">Edited</span>` : ""}
      </div>
      <p>${esc(sheet.swarmNote)}</p>
      <p class="sub">${esc(sheet.confidenceNote)}</p>
      <div class="sheet-grid">
        ${field("Problem", "problem", sheet.problem)}
        ${field("Who did which job", "jobs", sheet.jobs)}
        ${field("Tools", "tools", sheet.tools)}
      </div>
      <h3>Results</h3>
      <p class="sub">Kind is result, estimate, or forecast. The figure's numbers have to appear in that line's source sentence.</p>
      ${results || `<p class="banner">No numbered result is in the pinned pack. Do not add one unless you also add its source sentence and URL.</p>`}
      <p><button type="button" class="btn" data-action="add-result">Add a result line</button></p>
      <div class="sheet-grid">
        ${field("What the viewer can copy", "copy", sheet.copy)}
        ${field("Risks", "risks", sheet.risks)}
      </div>
      <div class="lockbar">
        <div id="blockers">${blockerInner(blocks)}</div>
        <div class="row-actions">
          <button type="button" class="btn btn-solid" id="lock-btn" data-action="lock" ${lockDisabled ? "disabled" : ""}>Lock fact sheet</button>
          <button type="button" class="btn" data-action="reload">Reload from pinned sources</button>
        </div>
      </div>
    </section>`;
}

function lockedFacts(sheet) {
  const lines = sheet.results.map((result) => `
    <article class="result" data-kind="${esc(result.kind)}">
      <p><strong>${esc(result.figure)}</strong> <span class="stamp quiet">${esc(result.kind)}</span></p>
      <blockquote class="sentence">${esc(result.sentence)}</blockquote>
      <p>${extLink(result.url)}</p>
      <p class="sub">Accessed ${esc(result.accessDate)}. ${esc(result.note || "")}</p>
    </article>`).join("");
  return `
    <section>
      <h2>Fact sheet</h2>
      <p class="banner ok">Locked. Drafts may use these lines only. This is not approval to publish.</p>
      <div class="badge-row">
        ${stamp(sheet.swarmFit)}
        <span class="stamp quiet">${esc(sheet.confidence)} confidence</span>
      </div>
      <p>${esc(sheet.swarmNote)}</p>
      <p class="sub">${esc(sheet.confidenceNote)}</p>
      <span class="field-label">Problem</span>
      <p class="read">${esc(sheet.problem)}</p>
      <span class="field-label">Who did which job</span>
      <p class="read">${esc(sheet.jobs)}</p>
      <span class="field-label">Tools</span>
      <p class="read">${esc(sheet.tools)}</p>
      <h3>Results</h3>
      ${lines}
      <span class="field-label">What the viewer can copy</span>
      <p class="read">${esc(sheet.copy)}</p>
      <span class="field-label">Risks</span>
      <p class="read">${esc(sheet.risks)}</p>
      <button type="button" class="btn" data-action="unlock">Unlock and withdraw approvals</button>
    </section>`;
}

function badCutControl() {
  return `
    <label class="check">
      <input type="checkbox" id="bad-cut" ${state.badCut ? "checked" : ""}>
      <span>Preview a Facebook cut that adds a new number (99%). This is not a fact. Approval stays blocked while it is on.</span>
    </label>`;
}

function draftStatus(draft) {
  if (draft.warning) return `<p class="banner warn">${esc(draft.warning)}</p>`;
  const clean = `<p class="banner ok">No new number in this cut.</p>`;
  if (state.approvals[draft.id]) {
    return `<p class="ready">Ready to publish</p><p class="sub">Approved ${esc(pacific(state.approvals[draft.id]))}. Not sent. This desk does not publish.</p>`;
  }
  return `${clean}<p class="not-ready">Draft saved · not ready to publish</p>`;
}

function approveControl(draft) {
  if (draft.warning) return `<button type="button" class="btn" disabled>Approve blocked</button>`;
  if (state.approvals[draft.id]) {
    return `<button type="button" class="btn" data-action="withdraw" data-id="${esc(draft.id)}">Withdraw approval</button>`;
  }
  return `<button type="button" class="btn btn-solid" data-action="approve" data-id="${esc(draft.id)}">Approve this cut</button>`;
}

function draftBody(draft) {
  if (draft.id === "instagram" && draft.parts) {
    return `<div class="slides">${draft.parts.map((slide) => `
      <article class="slide">
        <strong>${esc(slide.label)}</strong>
        <p>${esc(slide.text)}</p>
      </article>`).join("")}</div>`;
  }
  if (draft.id === "threads" && draft.parts) {
    return draft.parts.map((part) => `
      <div class="thread">
        <span class="meta-label">${esc(part.label)} · cut length ${charCount(part.text)} characters</span>
        <p class="prose">${esc(part.text)}</p>
      </div>`).join("");
  }
  const lang = draft.lang === "ko" ? ` lang="ko"` : "";
  return `<div class="prose"${lang}>${esc(draft.body)}</div>`;
}

function draftCard(draft) {
  const low = state.sheet?.swarmFit === "low" ? `<span class="stamp low">Low swarm fit</span>` : "";
  return `
    <article class="draft" id="draft-${esc(draft.id)}">
      <div class="draft-head">
        <h3>${esc(draft.name)}</h3>
        <div class="badge-row">${low}<span class="stamp quiet">${esc(draft.lang === "ko" ? "Korean" : "English")}</span></div>
      </div>
      <p class="sub">Format, not a result: ${esc(draft.format)}; ${esc(draft.length)}; ${esc(draft.aspect)}; ${esc(draft.tone)}.</p>
      <p class="sub">${esc(draft.lengthNote)}</p>
      ${draftStatus(draft)}
      ${draftBody(draft)}
      <div class="row-actions">${approveControl(draft)}</div>
    </article>`;
}

function draftsHtml() {
  if (!state.locked || !state.sheet) {
    return `
      <section>
        <h2>Channel drafts</h2>
        <p class="banner warn">Lock the fact sheet first. A channel cut does not start from an open sheet.</p>
        <button type="button" class="btn" data-action="nav" data-view="facts">Go to the fact sheet</button>
      </section>`;
  }
  const drafts = currentDrafts();
  const jump = drafts.map((draft) => `
    <button type="button" class="btn" data-action="jump" data-id="draft-${esc(draft.id)}">${esc(draft.name)}</button>
  `).join("");
  return `
    <section>
      <h2>Channel drafts</h2>
      <p class="lede">${esc(state.sheet.company)}. Nine cuts from the locked sheet. Length, tone, and frame change. The facts do not. A new number is a warning, and that cut cannot be approved.</p>
      ${state.badCut ? `<p class="banner warn">Facebook preview is on. That cut adds 99%, which is not in the locked fact sheet, so Approve stays blocked. The other cuts are unchanged.</p>` : ""}
      ${badCutControl()}
      <div class="draft-layout">
        <nav class="channel-jump" aria-label="Channels">${jump}</nav>
        <div>${drafts.map(draftCard).join("")}</div>
      </div>
    </section>`;
}

function nextCardHtml() {
  if (!state.nextPoints.length || !state.sheet) return "";
  const points = state.nextPoints.map((point) => `<li>${esc(point)}</li>`).join("");
  return `
    <article class="next-card">
      <p class="meta-label">Next episode card · not a publish</p>
      <h3>Follows ${esc(state.sheet.company)}</h3>
      <p>Accepted from the Auditor. These are the weakest points, not a new result.</p>
      <ul>${points}</ul>
      <p>You can reject this and ask for another. This desk will not replace it with a different idea, and it will not send it.</p>
      <button type="button" class="btn" data-action="reject-next">Reject and clear</button>
    </article>`;
}

function auditorHtml() {
  const ready = Object.keys(state.approvals).length > 0;
  if (!ready || !state.sheet) {
    return `
      <section class="auditor">
        <h2>Auditor</h2>
        <p class="banner">The critique opens after you approve a cut. Nothing is marked ready, and nothing is adopted, before that click.</p>
      </section>`;
  }
  const anyChecked = state.sheet.critique.some((item) => state.checked[item.id]);
  const checks = state.sheet.critique.map((item) => `
    <label class="check">
      <input type="checkbox" data-check="${esc(item.id)}" ${state.checked[item.id] ? "checked" : ""}>
      <span>${esc(item.point)}</span>
    </label>`).join("");
  return `
    <section class="auditor">
      <h2>Auditor</h2>
      <p class="lede">Weakest points. Check the ones to carry, then accept them onto the next episode card.</p>
      ${checks}
      <button type="button" class="btn btn-solid" id="accept-next" data-action="accept-next" ${anyChecked ? "" : "disabled"}>Accept into the next episode card</button>
      ${nextCardHtml()}
    </section>`;
}

function approveHtml() {
  if (!state.locked || !state.sheet) {
    return `
      <section>
        <h2>Approval</h2>
        <p class="banner">Nothing is ready to publish. Lock a fact sheet, read the cuts, then approve one.</p>
        <button type="button" class="btn" data-action="nav" data-view="facts">Go to the fact sheet</button>
      </section>`;
  }
  const drafts = currentDrafts();
  const rows = drafts.map((draft) => `
    <article class="draft" id="approve-${esc(draft.id)}">
      <div class="draft-head">
        <h3>${esc(draft.name)}</h3>
        ${draftStatus(draft)}
      </div>
      <p class="sub">${esc(draft.format)} · ${esc(draft.aspect)}</p>
      ${approveControl(draft)}
    </article>`).join("");
  return `
    <section>
      <h2>Approval</h2>
      <p class="lede">You are the only person who can mark a cut ready to publish. Approving does not send it. ${esc(channels.length)} channels are waiting on that click.</p>
      ${state.badCut ? `<p class="banner warn">Facebook preview is on. That cut adds 99%, which is not in the locked fact sheet, so Approve stays blocked.</p>` : ""}
      ${badCutControl()}
      ${rows}
      ${auditorHtml()}
    </section>`;
}

function viewHtml() {
  const flash = state.flash ? `<p class="banner">${esc(state.flash)}</p>` : "";
  const views = { collect: collectHtml, pack: packHtml, facts: factsHtml, drafts: draftsHtml, approve: approveHtml };
  return flash + views[state.view]();
}

function resetHtml() {
  if (!state.confirmReset) {
    return `<button type="button" class="btn" data-action="reset-ask">Clear this desk</button>`;
  }
  return `
    <span>Clear pins, the fact sheet, and approvals?</span>
    <button type="button" class="btn btn-rust" data-action="reset-yes">Clear</button>
    <button type="button" class="btn" data-action="reset-no">Keep</button>`;
}

function paintChrome() {
  document.querySelectorAll(".nav-btn").forEach((button) => {
    const on = button.dataset.view === state.view;
    button.setAttribute("aria-current", on ? "true" : "false");
  });
  const pack = document.querySelector('[data-view="pack"]');
  if (pack) pack.textContent = `Source pack (${state.pins.length})`;
  const status = document.querySelector("#status-pill");
  if (status) status.textContent = statusText();
  const episode = document.querySelector("#episode-name");
  if (episode) episode.textContent = episodeLabel();
  const slot = document.querySelector("#reset-slot");
  if (slot) slot.innerHTML = resetHtml();
}

function paintBlockers() {
  const box = document.querySelector("#blockers");
  if (!state.sheet || !box) return;
  const blocks = blockers(state.sheet);
  box.innerHTML = blockerInner(blocks);
  const lock = document.querySelector("#lock-btn");
  if (lock) lock.disabled = state.stale || blocks.length > 0;
  document.querySelectorAll(".result").forEach((row) => {
    row.classList.toggle("is-blocked", blocks.some((block) => block.id === row.dataset.id));
  });
}

function paintMain() {
  const query = document.querySelector("#q");
  const focused = document.activeElement === query;
  const caret = focused ? query.selectionStart : null;
  document.querySelector("#main").innerHTML = viewHtml();
  if (focused) {
    const next = document.querySelector("#q");
    if (next) {
      next.focus();
      if (caret != null) next.setSelectionRange(caret, caret);
    }
  }
  if (state.focusResult) {
    const target = document.querySelector(`[data-focus="${state.focusResult}"]`);
    target?.focus();
    state.focusResult = null;
  }
}

function render() {
  ensureShell();
  paintChrome();
  paintMain();
}

function writeField(el) {
  if (!state.sheet || state.locked) return;
  const key = el.dataset.field;
  if (key === "result") {
    const row = state.sheet.results.find((item) => item.id === el.dataset.id);
    const prop = el.dataset.key;
    if (row && ["figure", "kind", "sentence", "url", "accessDate", "note"].includes(prop)) row[prop] = el.value;
    return;
  }
  if (["problem", "jobs", "tools", "copy", "risks"].includes(key)) state.sheet[key] = el.value;
}

function rebuildSheet() {
  const item = getCase(state.episodeId);
  if (!item) {
    state.sheet = null;
    state.stale = false;
    state.dirty = false;
    return;
  }
  const ids = item.sources.map((source) => source.id).filter((id) => state.pins.includes(id));
  state.sheet = buildSheet(item, ids);
  state.stale = false;
  state.dirty = false;
}

function togglePin(sourceId) {
  if (state.locked) return;
  const owner = caseOfSource(sourceId);
  if (!owner) return;
  if (state.pins.includes(sourceId)) state.pins = state.pins.filter((id) => id !== sourceId);
  else state.pins.push(sourceId);
  if (!state.episodeId) {
    state.episodeId = owner.id;
    state.dirty = false;
  }
  if (state.dirty && owner.id === state.episodeId) {
    state.stale = true;
    return;
  }
  if (!state.dirty && state.episodeId) rebuildSheet();
}

function useCase(caseId) {
  if (state.locked) return;
  const item = getCase(caseId);
  if (!item) return;
  for (const source of item.sources) {
    if (!state.pins.includes(source.id)) state.pins.push(source.id);
  }
  state.episodeId = caseId;
  state.openId = caseId;
  state.locked = false;
  state.approvals = {};
  state.checked = {};
  state.nextPoints = [];
  state.badCut = false;
  state.dirty = false;
  rebuildSheet();
  state.view = "facts";
  state.flash = `${item.company} is the episode. Review the fact sheet, then lock it. Nothing is ready to publish.`;
  history.replaceState(null, "", "#facts");
}

function setEpisode(caseId) {
  if (state.locked) return;
  state.episodeId = caseId;
  state.approvals = {};
  state.checked = {};
  state.nextPoints = [];
  state.badCut = false;
  state.dirty = false;
  rebuildSheet();
  state.flash = `${getCase(caseId)?.company || "This case"} is the episode.`;
}

function lockSheet() {
  if (!state.sheet || state.stale || blockers(state.sheet).length) return;
  state.locked = true;
  state.dirty = false;
  state.flash = "Fact sheet locked. Channel drafts can start. Nothing is ready to publish yet.";
}

function addResult() {
  if (!state.sheet || state.locked) return;
  const id = `custom-${Date.now()}`;
  state.sheet.results.push({
    id,
    figure: "",
    kind: "result",
    note: "",
    sentence: "",
    url: "",
    sourceTitle: "Added on this desk",
    accessDate: "",
    published: "",
    sourceId: "custom",
    confidence: state.sheet.confidence,
  });
  state.dirty = true;
  state.focusResult = id;
}

function acceptNext() {
  if (!state.sheet || !Object.keys(state.approvals).length) return;
  state.nextPoints = state.sheet.critique
    .filter((item) => state.checked[item.id])
    .map((item) => item.point);
}

function go(view) {
  if (!VIEWS.includes(view)) return;
  state.view = view;
  state.flash = "";
  if (location.hash !== `#${view}`) history.replaceState(null, "", `#${view}`);
}

function onClick(event) {
  const el = event.target.closest("[data-action]");
  if (!el || el.disabled) return;
  const action = el.dataset.action;
  const id = el.dataset.id;
  if (action === "jump") {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (action === "focus-search") {
    document.querySelector("#q")?.focus();
    return;
  }
  if (action === "nav") go(el.dataset.view);
  else if (action === "fit") {
    state.fit = el.dataset.fit;
    syncOpenToVisible();
  }
  else if (action === "open") state.openId = id;
  else if (action === "pin") togglePin(id);
  else if (action === "use") useCase(id);
  else if (action === "episode") setEpisode(id);
  else if (action === "lock") lockSheet();
  else if (action === "unlock") {
    state.locked = false;
    state.approvals = {};
    state.flash = "Unlocking withdrew channel approvals. Nothing is ready to publish.";
  } else if (action === "reload") {
    state.locked = false;
    state.approvals = {};
    state.dirty = false;
    rebuildSheet();
    state.flash = "Fact sheet reloaded from the pinned sources. Approvals were withdrawn.";
  } else if (action === "add-result") addResult();
  else if (action === "remove-result") {
    state.sheet.results = state.sheet.results.filter((result) => result.id !== id);
    state.dirty = true;
  } else if (action === "approve") {
    const draft = currentDrafts().find((item) => item.id === id);
    if (canApprove(draft, state.locked)) state.approvals[id] = new Date().toISOString();
  } else if (action === "withdraw") delete state.approvals[id];
  else if (action === "accept-next") acceptNext();
  else if (action === "reject-next") {
    state.nextPoints = [];
    state.checked = {};
  } else if (action === "reset-ask") state.confirmReset = true;
  else if (action === "reset-no") state.confirmReset = false;
  else if (action === "reset-yes") {
    state = freshState();
    save();
    history.replaceState(null, "", "#collect");
    render();
    return;
  } else return;
  save();
  render();
}

function onInput(event) {
  if (event.target.id === "q") {
    state.query = event.target.value;
    syncOpenToVisible();
    save();
    paintHits();
    return;
  }
  if (event.target.dataset.field) {
    writeField(event.target);
    state.dirty = true;
    save();
    paintBlockers();
  }
}

function onChange(event) {
  if (event.target.id === "bad-cut") {
    state.badCut = event.target.checked;
    if (state.badCut) delete state.approvals.facebook;
    save();
    render();
    return;
  }
  if (event.target.dataset.check) {
    state.checked[event.target.dataset.check] = event.target.checked;
    save();
    const button = document.querySelector("#accept-next");
    if (button) button.disabled = !Object.values(state.checked).some(Boolean);
    return;
  }
  if (event.target.dataset.field) {
    writeField(event.target);
    state.dirty = true;
    save();
    paintBlockers();
  }
}

function ensureShell() {
  if (document.querySelector(".mast")) return;
  document.querySelector("#app").innerHTML = `
    <header class="mast">
      <div class="wrap mast-inner">
        <div>
          <p class="eyebrow">oh henry · success stories</p>
          <h1>Source Desk</h1>
        </div>
        <div class="mast-side">
          <p class="episode" id="episode-name"></p>
          <p class="status-pill" id="status-pill" aria-live="polite"></p>
        </div>
      </div>
    </header>
    <nav class="nav" aria-label="Stages">
      <div class="wrap nav-inner">
        <button type="button" class="nav-btn" data-action="nav" data-view="collect">Collect</button>
        <button type="button" class="nav-btn" data-action="nav" data-view="pack">Source pack</button>
        <button type="button" class="nav-btn" data-action="nav" data-view="facts">Fact sheet</button>
        <button type="button" class="nav-btn" data-action="nav" data-view="drafts">Drafts</button>
        <button type="button" class="nav-btn" data-action="nav" data-view="approve">Approval</button>
      </div>
    </nav>
    <main>
      <div class="wrap" id="main"></div>
    </main>
    <footer>
      <div class="wrap">
        <p>Sample cards filed 1 December 2026 (Pacific) from the series source list. No API key. No live fetch. This desk does not send a post and does not invent a metric.</p>
        <div id="reset-slot"></div>
      </div>
    </footer>`;
  const root = document.querySelector("#app");
  root.addEventListener("click", onClick);
  root.addEventListener("input", onInput);
  root.addEventListener("change", onChange);
}

function save() {
  const { focusResult, ...rest } = state;
  localStorage.setItem(KEY, JSON.stringify({ v: 1, state: rest }));
}

function sanitize() {
  const sourceIds = new Set(cases.flatMap((item) => item.sources.map((source) => source.id)));
  state.pins = (state.pins || []).filter((id) => sourceIds.has(id));
  state.approvals = state.approvals && typeof state.approvals === "object" ? state.approvals : {};
  state.checked = state.checked && typeof state.checked === "object" ? state.checked : {};
  state.nextPoints = Array.isArray(state.nextPoints) ? state.nextPoints : [];
  if (state.episodeId && !getCase(state.episodeId)) state.episodeId = null;
  if (state.sheet && !getCase(state.sheet.caseId)) state.sheet = null;
  if (!VIEWS.includes(state.view)) state.view = "collect";
  if (!getCase(state.openId)) state.openId = "capchase";
  if (!["all", "high", "medium", "low"].includes(state.fit)) state.fit = "all";
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (data && data.v === 1 && data.state) state = { ...freshState(), ...data.state };
    }
  } catch {
    state = freshState();
  }
  sanitize();
  const hash = location.hash.replace("#", "");
  if (VIEWS.includes(hash)) state.view = hash;
}

load();
render();
save();
