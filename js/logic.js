import { channels } from "./cases.js";
import { korean } from "./korean.js";

export function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

export function numericTokens(text) {
  const tokens = [];
  const re = /\d[\d,]*(?:\.\d+)?/g;
  const source = String(text ?? "");
  let match = re.exec(source);
  while (match) {
    tokens.push(match[0].replace(/,/g, ""));
    match = re.exec(source);
  }
  return tokens;
}

function normalizePhrase(value) {
  return String(value ?? "").toLowerCase().replace(/,/g, "").replace(/\s+/g, "");
}

const PHRASE_RE = /(?:[$£€]\s?\d[\d,]*(?:\.\d+)?(?:\s*(?:million|billion|m|k))?|\d[\d,]*(?:\.\d+)?\s*(?:%|percent|k\+|million|billion)|\d[\d,]*(?:\.\d+)?\s*k\b|\d+(?:\.\d+)?\s*-\s*\d+(?:\.\d+)?\s*x\b|\d+(?:\.\d+)?\s*x\b)/gi;

export function metricPhrases(text) {
  const found = [];
  const re = new RegExp(PHRASE_RE.source, "gi");
  const source = String(text ?? "");
  let match = re.exec(source);
  while (match) {
    found.push(normalizePhrase(match[0]));
    match = re.exec(source);
  }
  return found;
}

/** Numbers in `text` that do not appear in `corpus`. */
export function missingNumbers(text, corpus) {
  const allowed = new Set(numericTokens(corpus));
  const missing = [];
  const seen = new Set();
  for (const token of numericTokens(text)) {
    if (allowed.has(token) || seen.has(token)) continue;
    seen.add(token);
    missing.push(token);
  }
  const corpusNorm = normalizePhrase(corpus);
  const seenPhrase = new Set();
  for (const phrase of metricPhrases(text)) {
    if (seenPhrase.has(phrase)) continue;
    seenPhrase.add(phrase);
    if (!corpusNorm.includes(phrase)) missing.push(phrase);
  }
  return missing;
}

export function wordCount(text) {
  const trimmed = String(text ?? "").trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function charCount(text) {
  return [...String(text ?? "")].length;
}

export function fitLabel(fit) {
  if (fit === "high") return "High swarm fit";
  if (fit === "low") return "Low swarm fit";
  return "Medium swarm fit";
}

export function kindLabel(kind) {
  if (kind === "estimate") return "estimate";
  if (kind === "forecast") return "forecast";
  return "result";
}

const PROSE_FIELDS = [
  ["problem", "Problem"],
  ["jobs", "Who did which job"],
  ["tools", "Tools"],
  ["copy", "What the viewer can copy"],
  ["risks", "Risks"],
  ["country", "Country"],
  ["sector", "Sector"],
  ["swarmNote", "Swarm fit"],
  ["confidenceNote", "Confidence"],
];

export function sentenceCorpus(sheet) {
  return (sheet.sources || []).map((source) => source.sentence || "").join("\n");
}

export function draftCorpus(sheet) {
  const chunks = [
    sheet.company,
    sheet.title,
    sheet.sector,
    sheet.country,
    sheet.swarmNote,
    sheet.confidenceNote,
    sheet.confidence,
    sheet.swarmFit,
    sheet.problem,
    sheet.jobs,
    sheet.tools,
    sheet.copy,
    sheet.risks,
  ];
  for (const source of sheet.sources || []) {
    chunks.push(source.title, source.url, source.published, source.accessDate, source.sentence);
  }
  for (const result of sheet.results || []) {
    chunks.push(
      result.figure,
      result.kind,
      result.note,
      result.sentence,
      result.url,
      result.sourceTitle,
      result.accessDate,
      result.published,
      result.confidence,
    );
  }
  return chunks.filter(Boolean).join("\n");
}

export function buildSheet(caseItem, pinnedSourceIds) {
  const pinned = new Set(pinnedSourceIds);
  const sources = caseItem.sources.filter((source) => pinned.has(source.id));
  const byId = new Map(caseItem.sources.map((source) => [source.id, source]));
  const results = caseItem.results
    .filter((result) => pinned.has(result.sourceId))
    .map((result) => {
      const source = byId.get(result.sourceId);
      return {
        id: result.id,
        figure: result.figure,
        kind: result.kind,
        note: result.note || "",
        sentence: source?.sentence || "",
        url: source?.url || "",
        sourceTitle: source?.title || "",
        accessDate: source?.accessDate || "",
        published: source?.published || "",
        sourceId: result.sourceId,
        confidence: caseItem.confidence,
      };
    });
  return {
    caseId: caseItem.id,
    index: caseItem.index,
    company: caseItem.company,
    title: caseItem.title,
    sector: caseItem.sector,
    country: caseItem.country,
    swarmFit: caseItem.swarmFit,
    swarmNote: caseItem.swarmNote,
    confidence: caseItem.confidence,
    confidenceNote: caseItem.confidenceNote,
    problem: caseItem.problem,
    jobs: caseItem.jobs,
    tools: caseItem.tools,
    copy: caseItem.copy,
    risks: caseItem.risks,
    sources,
    results,
    critique: caseItem.critique.map((item) => ({ ...item })),
  };
}

export function blockers(sheet) {
  if (!sheet) return [{ id: "sheet", message: "Choose a case before locking a fact sheet." }];
  const items = [];
  const corpus = sentenceCorpus(sheet);
  if (!sheet.sources.length) {
    items.push({ id: "pack", message: "Pin at least one source. Outcome Checker will not lock an empty pack." });
  }
  sheet.results.forEach((result, index) => {
    const figure = (result.figure || "").trim();
    const sentence = (result.sentence || "").trim();
    if (!figure && !sentence && !(result.url || "").trim()) return;
    const label = figure || `Result ${index + 1}`;
    if (!sentence) {
      items.push({
        id: result.id,
        message: `${label}: Outcome Checker blocked this figure. Add the source sentence, or clear the figure.`,
      });
    } else {
      const missing = missingNumbers(figure, sentence);
      if (missing.length) {
        items.push({
          id: result.id,
          message: `${label}: Outcome Checker blocked ${missing.join(", ")}. That number is not in the source sentence.`,
        });
      }
    }
    if (!(result.url || "").trim()) {
      items.push({ id: result.id, message: `${label}: add the source URL.` });
    } else if (!/^https:\/\//i.test(result.url.trim())) {
      items.push({ id: result.id, message: `${label}: the source URL has to start with https://.` });
    }
    if (!(result.accessDate || "").trim()) {
      items.push({ id: result.id, message: `${label}: add the access date.` });
    }
    if ((result.note || "").trim()) {
      const missingNote = missingNumbers(result.note, corpus);
      if (missingNote.length) {
        items.push({
          id: result.id,
          message: `${label}: the note adds ${missingNote.join(", ")}, which is not in a pinned source sentence.`,
        });
      }
    }
  });
  for (const [field, label] of PROSE_FIELDS) {
    const missing = missingNumbers(sheet[field], corpus);
    if (missing.length) {
      items.push({
        id: field,
        message: `${label} adds ${missing.join(", ")}, which is not in a pinned source sentence.`,
      });
    }
  }
  return items;
}

function resultLine(result) {
  const note = result.note ? ` Note: ${result.note}` : "";
  return `${result.figure} (${kindLabel(result.kind)}). Source sentence: ${result.sentence} Source: ${result.sourceTitle}. ${result.url} Accessed ${result.accessDate}. Published: ${result.published}.${note}`;
}

function resultBlock(sheet) {
  if (!sheet.results.length) return "No numbered result is in the pinned pack. Do not add one.";
  return sheet.results.map(resultLine).join("\n");
}

function linkBlock(sheet) {
  if (!sheet.sources.length) return "No source is pinned.";
  return sheet.sources
    .map((source) => `${source.title}. ${source.url} Published: ${source.published}. Accessed ${source.accessDate}.`)
    .join("\n");
}

function lead(sheet) {
  const first = sheet.results[0];
  if (!first) {
    return `${sheet.company}. No numbered result is in the pinned pack. Do not add one. Confidence is ${sheet.confidence}.`;
  }
  return `${sheet.company}. ${first.figure} (${kindLabel(first.kind)}). Source: ${first.sourceTitle}. Accessed ${first.accessDate}. Confidence is ${sheet.confidence}.`;
}

function guard(sheet) {
  return sheet.swarmFit === "low" ? sheet.swarmNote : "";
}

function englishSections(sheet) {
  return [
    { label: "Hook", text: [guard(sheet), lead(sheet), sheet.confidenceNote].filter(Boolean).join("\n") },
    { label: "Problem", text: sheet.problem },
    { label: "Swarm design", text: sheet.swarmNote },
    { label: "What each agent did", text: sheet.jobs },
    { label: "Tools", text: sheet.tools },
    { label: "Results with sources", text: resultBlock(sheet) },
    { label: "What the audience can copy", text: sheet.copy },
    { label: "Risks", text: sheet.risks },
    { label: "Links", text: linkBlock(sheet) },
  ];
}

function joinSections(sections) {
  return sections.map((section) => `${section.label}\n${section.text}`).join("\n\n");
}

function koreanKind(kind) {
  if (kind === "estimate") return "추정";
  if (kind === "forecast") return "전망";
  return "결과";
}

function confidenceKo(confidence) {
  if (confidence === "high") return "높음";
  if (confidence === "low") return "낮음";
  return "중간";
}

function koCopy(sheet) {
  return korean[sheet.caseId];
}

function koreanLead(sheet) {
  const first = sheet.results[0];
  const confidence = confidenceKo(sheet.confidence);
  if (!first) {
    return `${sheet.company}. 핀으로 고정된 숫자 결과는 없다. 숫자를 더하지 않는다. 신뢰도 ${confidence}.`;
  }
  return `${sheet.company}. ${first.figure} (${koreanKind(first.kind)}). 출처: ${first.sourceTitle}. 확인일 ${first.accessDate}. 신뢰도 ${confidence}.`;
}

function koreanGuard(sheet) {
  const copy = koCopy(sheet);
  return sheet.swarmFit === "low" ? copy.swarmNote : "";
}

function koreanSections(sheet, opening) {
  const copy = koCopy(sheet);
  const sections = [
    {
      label: "첫 줄",
      text: opening || [koreanGuard(sheet), koreanLead(sheet), copy.confidenceNote].filter(Boolean).join("\n"),
    },
    { label: "문제", text: copy.problem },
    { label: "스웜 설계", text: copy.swarmNote },
    { label: "누가 어떤 일을 했나", text: copy.jobs },
    { label: "도구", text: copy.tools },
    { label: "출처가 붙은 결과", text: resultBlock(sheet) },
    { label: "시청자가 가져갈 것", text: copy.copy },
    { label: "위험", text: copy.risks },
    { label: "링크", text: linkBlock(sheet) },
  ];
  return sections;
}

function tistoryOpening(sheet) {
  const copy = koCopy(sheet);
  const first = sheet.results[0];
  const figure = first ? first.figure : "핀으로 고정된 숫자 결과는 없다. 숫자를 더하지 않는다.";
  const source = first ? first.sourceTitle : sheet.sources[0]?.title || "";
  const accessed = first ? first.accessDate : sheet.sources[0]?.accessDate || "";
  return [
    `${sheet.company} 카드다. 검색용으로 다시 적되, 잠긴 팩트 밖으로는 나가지 않는다.`,
    `먼저 한계다. ${copy.confidenceNote} ${copy.swarmNote}`,
    `결과 표기는 이렇다. ${figure} 출처: ${source}. 확인일 ${accessed}.`,
  ].join("\n");
}

function bandBody(sheet) {
  const copy = koCopy(sheet);
  const first = sheet.results[0];
  return [
    koreanGuard(sheet),
    koreanLead(sheet),
    copy.confidenceNote,
    "이번 주에 가져갈 것",
    copy.copy,
    first ? `출처 문장: ${first.sentence}` : "",
    "질문: 이번 주에 당신 사업에서 어떤 기능 하나를 먼저 넘기겠습니까?",
  ]
    .filter(Boolean)
    .join("\n\n");
}

function whatsappBody(sheet) {
  const link = sheet.results[0]
    ? `${sheet.results[0].sourceTitle}. ${sheet.results[0].url}`
    : linkBlock(sheet);
  const low = sheet.swarmFit === "low" ? sheet.swarmNote : "";
  const lowShort = sheet.swarmFit === "low" ? "Low swarm fit." : "";
  const candidates = [
    {
      text: [low, lead(sheet), sheet.copy, link].filter(Boolean).join("\n\n"),
      note: "Within the character target. Format target, not a business result.",
    },
    {
      text: [low, lead(sheet), link].filter(Boolean).join("\n\n"),
      note: "Short cut omitted the copy step to stay inside the character target. It did not replace that step with a new claim.",
    },
    {
      text: [lowShort, lead(sheet), link].filter(Boolean).join("\n\n"),
      note: "Short cut kept the swarm label, one result, the source, and the access date. The longer note stays on the fact sheet.",
    },
  ];
  const fit = candidates.find((item) => charCount(item.text) <= 500);
  if (fit) return fit;
  return {
    text: candidates[candidates.length - 1].text,
    note: "Still over the character target because the figure and the URL are kept whole. Do not chop a number or a URL to fit.",
  };
}

function facebookBody(sheet) {
  const first = sheet.results[0];
  return [
    guard(sheet),
    lead(sheet),
    first ? resultLine(first) : "No numbered result is in the pinned pack. Do not add one.",
    sheet.risks,
  ]
    .filter(Boolean)
    .join("\n\n");
}

const BAD_CUT = "A tighter cut would also claim 99% of tickets never reach a person.";

function finish(channel, body, extra = {}) {
  return {
    id: channel.id,
    name: channel.name,
    format: channel.format,
    length: channel.length,
    tone: channel.tone,
    aspect: channel.aspect,
    lang: channel.lang,
    body,
    parts: extra.parts || null,
    lengthNote: extra.lengthNote || "",
    warning: null,
  };
}

export function buildDrafts(sheet, options = {}) {
  const badCut = Boolean(options.badCut);
  const youtube = joinSections([
    { label: "Spoken cut", text: "Chapters follow the story template. On screen, do not put a number that is not in the fact sheet." },
    ...englishSections(sheet),
  ]);
  const google = joinSections([
    { label: "Article", text: "This article uses only the locked fact sheet. Length and tone are the only things that change." },
    ...englishSections(sheet),
  ]);
  const naver = joinSections([
    { label: "번역", text: "이 글은 잠긴 팩트 시트만 옮긴다. 수치의 표기는 시트와 같다." },
    ...koreanSections(sheet),
  ]);
  const tistory = joinSections(koreanSections(sheet, tistoryOpening(sheet)));
  const band = bandBody(sheet);
  let facebook = facebookBody(sheet);
  if (badCut) facebook = `${facebook}\n\n${BAD_CUT}`;
  const whatsapp = whatsappBody(sheet);
  const threadParts = [
    { label: "Post", text: [guard(sheet), lead(sheet)].filter(Boolean).join("\n") },
    { label: "Reply · jobs", text: sheet.jobs },
    { label: "Reply · copy", text: sheet.copy },
    { label: "Reply · risk", text: sheet.risks },
  ];
  const slides = [
    { label: "Hook", text: [guard(sheet), lead(sheet), sheet.confidenceNote].filter(Boolean).join("\n") },
    { label: "Problem", text: sheet.problem },
    { label: "Jobs", text: sheet.jobs },
    { label: "Tools", text: sheet.tools },
    { label: "Results", text: resultBlock(sheet) },
    { label: "Copy", text: sheet.copy },
    { label: "Risks", text: sheet.risks },
    { label: "Source", text: `${linkBlock(sheet)}\nConfidence: ${sheet.confidence}. ${sheet.confidenceNote}` },
  ];

  const bodies = {
    youtube: finish(channels[0], youtube, {
      lengthNote: `${wordCount(youtube)} words in this cut. Format target: ${channels[0].length}. A short outline does not add filler facts.`,
    }),
    "google-blog": finish(channels[1], google, {
      lengthNote: `${wordCount(google)} words in this cut. Format target: ${channels[1].length}. This cut does not add filler to reach the target.`,
    }),
    "naver-blog": finish(channels[2], naver, {
      lengthNote: `${wordCount(naver)} words in this cut. Format target: ${channels[2].length}. Korean is a language pass. Figures stay as locked.`,
    }),
    band: finish(channels[3], band, {
      lengthNote: `${wordCount(band)} words in this cut, then one question. Format target: ${channels[3].length}.`,
    }),
    tistory: finish(channels[4], tistory, {
      lengthNote: `${wordCount(tistory)} words in this cut. Format target: ${channels[4].length}. Different opening from Naver. Same facts.`,
    }),
    facebook: finish(channels[5], facebook, {
      lengthNote: badCut
        ? "Preview only. The last sentence is not a fact. Fact Lock should stop it."
        : `${wordCount(facebook)} words in this cut. Format target: ${channels[5].length}. Later results are omitted, not replaced.`,
    }),
    whatsapp: finish(channels[6], whatsapp.text, {
      lengthNote: `${charCount(whatsapp.text)} characters. ${whatsapp.note}`,
    }),
    threads: finish(channels[7], joinSections(threadParts), {
      parts: threadParts,
      lengthNote: threadParts
        .map((part) => `${part.label}: ${charCount(part.text)} characters`)
        .join(" · "),
    }),
    instagram: finish(channels[8], joinSections(slides), {
      parts: slides,
      lengthNote: `${slides.length} slides in this cut. Format target: ${channels[8].length}. Last slide is the source and the confidence.`,
    }),
  };

  const corpus = draftCorpus(sheet);
  return channels.map((channel) => {
    const draft = bodies[channel.id];
    const missing = missingNumbers(draft.body, corpus);
    draft.warning = missing.length
      ? `This cut adds a number that is not in the locked fact sheet: ${missing.join(", ")}. Remove it before approval.`
      : null;
    return draft;
  });
}

export function canApprove(draft, locked) {
  return Boolean(locked && draft && !draft.warning);
}

export const BAD_CUT_SENTENCE = BAD_CUT;
