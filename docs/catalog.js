"use strict";

const areas = new Map([
  ["Harness", "Harness"],
  ["Simulation", "Simulation"],
  ["RL", "Reinforcement learning"],
]);
const form = document.querySelector("form");
const query = document.querySelector("#query");
const area = document.querySelector("#area");
const sort = document.querySelector("#sort");
const status = document.querySelector("#status");
const results = document.querySelector("#results");
const coverage = document.querySelector("#coverage");
const numberFormat = new Intl.NumberFormat("en");
let catalogue;

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content != null) node.textContent = content;
  if (className) node.className = className;
  return node;
}

function link(value, label) {
  try {
    const url = new URL(value);
    if (!["https:", "http:"].includes(url.protocol)) return null;
    const node = element("a", label);
    node.href = url.href;
    return node;
  } catch {
    return null;
  }
}

function numeric(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && /^\s*-?\d[\d,]*(\.\d+)?\s*$/.test(value)) {
    const parsed = Number(value.replaceAll(",", ""));
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}

function compareDescending(first, second) {
  if (first === second) return 0;
  if (first == null) return 1;
  if (second == null) return -1;
  return second - first;
}

function dateRank(value) {
  if (typeof value !== "string" || !/^\d{4}(-\d{2}(-\d{2})?)?$/.test(value)) return null;
  const time = Date.parse(value);
  const normalized = Number.isFinite(time) ? new Date(time).toISOString() : "";
  return normalized.startsWith(value) ? time : null;
}

function renderCoverage() {
  const counts = new Map(Array.from(areas.keys(), key => [key, 0]));
  for (const entry of catalogue) counts.set(entry.section, counts.get(entry.section) + 1);
  const maximum = Math.max(1, ...counts.values());
  coverage.replaceChildren(...Array.from(counts, ([key, count]) => {
    const row = element("li");
    const label = element("div", null, "chart-label");
    label.append(element("span", areas.get(key)), element("span", numberFormat.format(count)));
    const track = element("div", null, "track");
    track.setAttribute("aria-hidden", "true");
    const fill = element("div", null, "fill");
    fill.style.width = `${count / maximum * 100}%`;
    track.append(fill);
    row.append(label, track);
    return row;
  }));
}

function renderCard(entry) {
  const item = element("li");
  const card = element("article", null, "card");
  const meta = element("div", null, "meta");
  meta.append(element("span", areas.get(entry.section), "badge"));
  if (entry.date) {
    const date = element("span", entry.date);
    meta.append(date);
  }
  if (entry.version) meta.append(element("span", entry.version));
  const title = element("h3");
  title.append(link(entry.url, entry.title) ?? entry.title);
  card.append(meta, title);
  if (entry.insight) card.append(element("p", entry.insight));
  if (entry.evidence) {
    const evidence = element("details", null, "evidence");
    evidence.append(element("summary", "Evidence"));
    for (const value of [entry.evidence].flat()) {
      if (typeof value !== "string") continue;
      const paragraph = element("p");
      paragraph.append(link(value, value) ?? value);
      evidence.append(paragraph);
    }
    card.append(evidence);
  }
  const metrics = element("div", null, "card-links");
  if (entry.heat != null && entry.heat !== "") {
    const heat = numeric(entry.heat);
    const label = `${heat == null ? entry.heat : numberFormat.format(heat)} GitHub stars`;
    metrics.append(link(entry.heatUrl, label) ?? element("span", label));
  } else {
    const source = link(entry.heatUrl, "Project repository");
    if (source) metrics.append(source);
  }
  if (numeric(entry.score) != null) metrics.append(element("span", `Score ${numberFormat.format(numeric(entry.score))}`));
  if (metrics.childNodes.length) card.append(metrics);
  item.append(card);
  return item;
}

function render() {
  if (!catalogue) return;
  const terms = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const entries = catalogue.filter(entry => {
    if (area.value && area.value !== entry.section) return false;
    const content = [entry.title, areas.get(entry.section), entry.section, entry.date,
      entry.version, entry.insight, entry.evidence].flat().join(" ").toLowerCase();
    return terms.every(term => content.includes(term));
  });
  const ranking = sort.value === "date" ? null : sort.value;
  entries.sort((first, second) =>
    (ranking ? compareDescending(numeric(first[ranking]), numeric(second[ranking])) : 0)
    || compareDescending(dateRank(first.date), dateRank(second.date))
    || first.title.localeCompare(second.title, "en")
  );
  results.replaceChildren(...entries.map(renderCard));
  if (!catalogue.length) status.textContent = "The catalogue has no entries yet.";
  else if (!entries.length) status.textContent = "No entries match your search.";
  else status.textContent = `${numberFormat.format(entries.length)} of ${numberFormat.format(catalogue.length)} entries`;
}

form.addEventListener("submit", event => event.preventDefault());
query.addEventListener("input", render);
area.addEventListener("change", render);
sort.addEventListener("change", render);
form.addEventListener("reset", () => queueMicrotask(render));

async function loadCatalogue() {
  try {
    const response = await fetch("./catalog.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data) || data.some(entry => !entry || !areas.has(entry.section)
      || typeof entry.title !== "string" || !entry.title.trim())) {
      throw new Error("Invalid catalogue entries");
    }
    catalogue = data;
    renderCoverage();
    render();
  } catch {
    status.textContent = "The catalogue could not be loaded. Try refreshing the page.";
  }
}

loadCatalogue();
