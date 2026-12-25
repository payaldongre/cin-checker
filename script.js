// Codes from docs/reference.md (compiled 24 December 2026).
const STATES = {
  AN: "Andaman and Nicobar Islands", AP: "Andhra Pradesh", AR: "Arunachal Pradesh", AS: "Assam", BR: "Bihar",
  CH: "Chandigarh", CG: "Chhattisgarh", CT: "Chhattisgarh",
  DN: "Dadra and Nagar Haveli and Daman and Diu", DD: "Dadra and Nagar Haveli and Daman and Diu",
  DL: "Delhi", DC: "Delhi", GA: "Goa", GJ: "Gujarat", HR: "Haryana", HP: "Himachal Pradesh",
  JK: "Jammu and Kashmir", JH: "Jharkhand", KA: "Karnataka", KL: "Kerala", LA: "Ladakh", LH: "Ladakh", LD: "Lakshadweep",
  MP: "Madhya Pradesh", MH: "Maharashtra", PN: "Maharashtra", MR: "Maharashtra", ME: "Maharashtra",
  MN: "Manipur", ML: "Meghalaya", MZ: "Mizoram", NL: "Nagaland", OD: "Odisha", OR: "Odisha",
  PY: "Puducherry", PB: "Punjab", RJ: "Rajasthan", SK: "Sikkim", TN: "Tamil Nadu", TZ: "Tamil Nadu",
  TG: "Telangana", TS: "Telangana", TR: "Tripura", UP: "Uttar Pradesh", UW: "Uttar Pradesh",
  UK: "Uttarakhand", UR: "Uttarakhand", UT: "Uttarakhand", WB: "West Bengal", WR: "West Bengal"
};
const TYPES = {
  PTC: "Private limited company", PLC: "Public limited company", OPC: "One person company",
  GOI: "Central government company", SGC: "State government company", NPL: "Not-for-profit (Section 8) company",
  FTC: "Private subsidiary of a foreign company", FLC: "Public financial lease company",
  ULL: "Public company with unlimited liability", ULT: "Private company with unlimited liability",
  GAP: "General association, public", GAT: "General association, private"
};
const LABEL = { valid: "Valid", invalid: "Invalid" };
const $ = id => document.getElementById(id);

// One entry per line (commas, semicolons and tabs also separate).
// Words (company names, headers, serial numbers) are ignored, broken numbers are
// kept, and spaced pieces join only between CIN parts or after the 3 letters of an LLPIN.
const LOW_YEAR = 1850;
// A 4-digit year is never the serial part of an LLPIN (so "SBI 2020" is not "SBI-2020").
const isYear = t => /^\d{4}$/.test(t) && +t >= LOW_YEAR && +t <= new Date().getFullYear();
const clean = s => s.replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/["'“”‘’]/g, "").replace(/[–—]/g, "-").toUpperCase();
const finished = s => /^[A-Z]{3}-?\d{4}$/.test(s) || /^F\d{5}$/.test(s) || s.length >= 21;
// Letter or digit at each CIN position: 0 letter, 1-5 digits, 6-7 letters, 8-11 digits, 12-14 letters, 15-20 digits.
const isLetterAt = i => i === 0 || (i >= 6 && i <= 7) || (i >= 12 && i <= 14);
const CIN_BREAKS = [1, 6, 8, 12, 15];
const digitsOf = t => t.replace(/-/g, "");
function fitsCin(s, from) {
  return [...s].every((ch, k) => {
    const i = from + k;
    return i < 21 && (isLetterAt(i) ? /[A-Z]/.test(ch) : /[0-9OI]/.test(ch));
  });
}
// A token that looks like a (possibly broken) number, not a word or serial number.
function numberToken(t) {
  const letters = (t.match(/[A-Z]/g) || []).length, digits = (t.match(/[0-9]/g) || []).length;
  if (letters && digits) return t[0] >= "A" ? t.length >= 3 : t.length >= 5;
  if (!letters) return digits >= 12;                     // long digit run (a CIN missing its letters)
  return false;                                          // a word (company name, header) is not a number
}
function startsEntry(t, next) {
  if (/^[A-Z]$/.test(t)) return /^[LU]$/.test(t) && /^[0-9]/.test(next);   // listing letter before the industry digits
  if (/^[A-Z]{3}$/.test(t)) return /^[0-9]{1,6}$/.test(next) && !isYear(next);   // first 3 letters of an LLPIN, not a year
  return numberToken(t);
}
function canJoin(cur, t) {
  const add = digitsOf(t);
  if (!add) return null;
  if (cur.length === 3 && /^[A-Z]{3}$/.test(cur)) return /^[0-9]{1,6}$/.test(add) && !isYear(add) ? add : null;   // after the 3 letters of an LLPIN
  if (!CIN_BREAKS.includes(cur.length) || cur.length + add.length > 21) return null;
  if (!fitsCin(cur, 0) || !fitsCin(add, cur.length)) return null;
  return add;
}
function splitItems(text) {
  const out = [];
  const label = /\b(?:CIN|LLPIN)\b\.?\s*(?:(?:NO|NUMBER)\.?\s*)?[:#-]?\s*/gi;
  for (const line of text.replace(/[\u200B-\u200D\uFEFF]/g, "").split(/\r\n|[\n\r]/)) {
    const body = line.replace(/^\s*(\d+[.)]|[-•*])\s+/, "").replace(label, " ");
    // A bare "AAB 2020" line is still an LLPIN with its spaces removed. Only letters that
    // can start an LLPIN (A, not a month) take a year, and only when nothing else is on the line.
    const solo = clean(body).trim().match(/^(A[A-Z]{2})\s+(\d{4})$/);
    if (solo && !/^A(?:PR|UG)$/.test(solo[1]) && isYear(solo[2])) { out.push({ code: solo[1] + solo[2], spaced: true }); continue; }
    for (const piece of body.split(/[,;\t]+/)) {
      const toks = [...clean(piece).matchAll(/[A-Z0-9]+(?:-[A-Z0-9]+)*/g)].map(m => m[0]);
      let cur = "", parts = 0;
      const flush = () => { if (cur) { out.push({ code: cur, spaced: parts > 1 }); cur = ""; parts = 0; } };
      const start = t => { cur = t; parts = 1; if (finished(cur)) flush(); };
      for (let i = 0; i < toks.length; i++) {
        const t = toks[i];
        if (cur) {
          const add = canJoin(cur, t);
          if (add) { cur += add; parts++; if (finished(cur)) flush(); continue; }
          flush();
        }
        if (startsEntry(t, toks[i + 1] || "")) start(t);
      }
      flush();
    }
  }
  return out;
}
const split = text => splitItems(text).map(item => item.code);

function check(code, spaced) {
  const r = { code, kind: "Unknown", listing: "Unknown", state: "Unknown", year: "Unknown", type: "Unknown", errors: [], notes: [], parts: [], spaced: !!spaced };
  if (/^F\d{5}$/.test(code)) {
    r.kind = "Foreign company (FCRN)";
    r.errors.push("This is a foreign company number (FCRN), not a CIN or LLPIN.");
  } else if (code.length === 7 || code.length === 8) {
    r.kind = "LLP";
    r.listing = "Unlisted";
    r.state = r.year = "Not in the number";
    r.notes.push("An LLPIN is only a serial number. Check MCA records for state and incorporation date.");
    r.type = "Limited liability partnership";
    const m = code.match(/^([A-Z]{3})-?(\d{4})$/);
    if (!m) r.errors.push("An LLPIN is 3 letters then 4 digits, like AAB-1234.");
    else if (m[2] === "0000") r.errors.push("The 4 digits of an LLPIN cannot be 0000.");
    else r.code = m[1] + "-" + m[2];
  } else if (code.length === 21) {
    checkCin(code, r);
  } else if (code.length >= 12) {
    checkLength(code, r);
  } else {
    r.errors.push(`It has ${code.length} characters. A CIN has 21 and an LLPIN looks like AAB-1234.`);
  }
  r.status = r.errors.length ? "invalid" : "valid";
  return r;
}

// Wrong-length CIN: say how far out it is and, if possible, which part.
function checkLength(c, r) {
  const gap = 21 - c.length;
  r.errors.push(`${c.length} characters, a CIN needs 21 (${Math.abs(gap)} ${gap > 0 ? "missing" : "extra"}).`);

  // Split into runs: letters, digits, letters, digits, letters, digits.
  const runs = c.match(/^([A-Z]?)(\d+)([A-Z]+)(\d+)([A-Z]+)(\d+)$/);
  if (!runs) return;                       // the pattern is too broken to say which part
  const parts = [["Listing status", 1], ["Industry code", 5], ["State code", 2], ["Year", 4], ["Company type", 3], ["Registration number", 6]];
  parts.forEach(([name, need], i) => {
    const has = runs[i + 1].length;
    if (has !== need) r.errors.push(`${name} seems ${has < need ? "short" : "too long"}: it has ${has} of ${need} characters.`);
  });
}

function checkCin(c, r) {
  const listing = c[0], nic = c.slice(1, 6), state = c.slice(6, 8), year = c.slice(8, 12), type = c.slice(12, 15), serial = c.slice(15);
  const now = new Date().getFullYear();
  r.kind = "Company";
  if (listing === "L") r.listing = "Listed";
  else if (listing === "U") r.listing = "Unlisted";
  else r.errors.push(`Character 1 is "${listing}". It must be L (listed) or U (unlisted).`);

  if (!/^\d{5}$/.test(nic)) r.errors.push(`Characters 2 to 6 are "${nic}". The industry code must be 5 digits.`);

  if (STATES[state]) r.state = STATES[state];
  else r.errors.push(`Characters 7 and 8: "${state}" is not a state code.`);

  const yearOk = /^\d{4}$/.test(year) && +year >= LOW_YEAR && +year <= now;
  if (yearOk) r.year = year;
  else r.errors.push(`Characters 9 to 12 are "${year}". The year must be 4 digits, from ${LOW_YEAR} to ${now}.`);

  if (TYPES[type]) r.type = `${TYPES[type]} (${type})`;
  else r.errors.push(`Characters 13 to 15: "${type}" is not a company type.`);

  if (serial === "000000") r.errors.push("Registration number (characters 16 to 21) is 000000. Registration numbers start from 000001.");
  else if (!/^\d{6}$/.test(serial)) r.errors.push(`Registration number (characters 16 to 21) is "${serial}". It must be 6 digits.`);

  // The 6 parts: label, text, and whether that part is wrong.
  r.parts = [
    ["Listing status", listing, listing !== "L" && listing !== "U"],
    ["Industry code", nic, !/^\d{5}$/.test(nic)],
    ["State code", state, !STATES[state]],
    ["Year", year, !yearOk],
    ["Company type", type, !TYPES[type]],
    ["Registration number", serial, !/^\d{6}$/.test(serial) || serial === "000000"]
  ];
  if (/O/.test(nic + year + serial)) r.errors.push("There is a letter O where a digit belongs. Did you mean zero?");
  if (/I/.test(nic + year + serial)) r.errors.push("There is a letter I where a digit belongs. Did you mean one?");
}

// ---------- UI state ----------
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let results = [], filter = "all", shown = 0;

// Pasted text only ever goes in through textContent.
function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function fields(r) {
  return [["Company or LLP", r.kind], ["Listing", r.listing], ["State", r.state], ["Year", r.year], ["Company type", r.type]];
}

async function copy(text, button) {
  let ok = true;
  try { await navigator.clipboard.writeText(text); }
  catch {
    const box = el("textarea", text);
    box.setAttribute("readonly", "");
    box.style.position = "fixed";
    box.style.top = "0";
    box.style.opacity = "0";
    document.body.append(box);
    box.select();
    ok = document.execCommand("copy");
    box.remove();
  }
  button.textContent = ok ? "Copied" : "Copy failed";
  button.classList.toggle("done", ok);
  clearTimeout(button._timer);
  button._timer = setTimeout(() => { button.textContent = "Copy"; button.classList.remove("done"); }, 1500);
}

const shortType = t => t.replace(/ \([A-Z]{3}\)$/, "");

// The one-line facts under each number, like "Company · Unlisted · Karnataka · 2020 · Private limited company".
function factsLine(r) {
  if (r.kind === "LLP") return r.status === "valid" ? "LLP · Unlisted · State and year not in number" : "LLP · Unlisted";
  const vals = [r.kind, r.listing, r.state, r.year, shortType(r.type)];
  return (r.status === "invalid" ? vals.filter(v => v !== "Unknown" && v !== "Not in the number") : vals).join(" · ");
}

function row(r) {
  const li = el("li", undefined, "item " + r.status);
  const top = el("div", undefined, "top");
  const actions = el("div", undefined, "actions");

  const copyBtn = el("button", "Copy", "btn sm copy");
  copyBtn.type = "button";
  copyBtn.onclick = () => copy(r.code, copyBtn);

  const toggle = el("button", "Details", "btn sm toggle");
  toggle.type = "button";
  const detailsId = "details-" + r.line;
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", detailsId);

  const badge = el("span", undefined, "badge");
  badge.append(el("i", undefined, "dot"), el("span", LABEL[r.status]));
  actions.append(copyBtn, toggle);
  top.append(el("span", r.line, "num"), el("span", r.code, "code"), badge, actions);
  li.append(top);

  // Line 2: the facts in one wrapping line. Invalid rows leave out values that are not known.
  const facts = factsLine(r);
  if (facts) li.append(el("p", facts, "facts"));

  // Every error stays visible on the row in small red text. Labels and notes open with "Details".
  r.errors.forEach(e => li.append(el("p", e, "summary")));
  if (r.spaced) li.append(el("p", "Spaces were removed from this number before checking.", "spaced"));

  const panel = el("div", undefined, "details");
  panel.id = detailsId;
  panel.hidden = true;
  const list = el("dl", undefined, "fields");
  fields(r).forEach(([name, value]) => {
    const quiet = value === "Unknown" || value === "Not in the number";
    if (r.status === "invalid" && quiet) return;
    const box = el("div");
    box.append(el("dt", name), el("dd", value, quiet ? "unknown" : ""));
    list.append(box);
  });
  if (list.children.length) panel.append(list);
  r.notes.forEach(n => panel.append(el("p", n, "note")));
  if (r.status === "invalid") panel.append(el("p", "Check the number against the original document.", "note"));
  if (r.parts.length) {
    const parts = el("div", undefined, "parts");
    r.parts.forEach(([name, value, wrong]) => {
      const box = el("div", undefined, wrong ? "wrong" : "");
      box.append(el("small", wrong ? `${name} (wrong)` : name), el("strong", value));
      parts.append(box);
    });
    panel.append(parts);
  }
  li.append(panel);

  toggle.onclick = () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.textContent = open ? "Details" : "Hide";
    panel.hidden = open;
    li.classList.toggle("open", !open);
  };
  return li;
}

// Draw 100 rows at a time so very long lists stay quick.
function draw(reset) {
  const list = results.filter(r => filter === "all" || r.status === filter);
  if (reset) { shown = 0; $("results").replaceChildren(); }
  const next = list.slice(shown, shown + 100);
  $("results").append(...next.map(row));
  shown += next.length;
  $("results").hidden = !list.length;
  $("more").hidden = shown >= list.length;
  if (shown < list.length) $("more").textContent = `Show ${Math.min(100, list.length - shown)} more`;
  $("shown").textContent = list.length
    ? `Showing ${shown} of ${list.length}`
    : (filter === "all" ? "No numbers in this list." : `No ${filter} numbers in this list.`);
}

function drawCounts() {
  const buttons = [["all", "All"], ["valid", "Valid"], ["invalid", "Invalid"]].map(([key, name]) => {
    const b = el("button", undefined, "count");
    b.type = "button";
    b.dataset.key = key;
    b.append(el("span", String(results.filter(r => key === "all" || r.status === key).length), "count-num"));
    const label = el("span", undefined, "count-label");
    label.append(el("i", undefined, "dot " + key), el("span", name));
    b.append(label);
    b.setAttribute("aria-pressed", String(key === filter));
    b.onclick = () => { filter = key; drawCounts(); draw(true); };
    return b;
  });
  $("counts").replaceChildren(...buttons);
}

function reset(message = "") {
  results = [];
  $("output").hidden = true;
  $("empty").hidden = false;
  $("message").textContent = message;
}

function updateCount() {
  const n = splitItems($("list").value).length;
  $("count").textContent = n ? `${n} number${n === 1 ? "" : "s"} in the list` : "No numbers yet";
}

function run() {
  const items = splitItems($("list").value);
  if (!items.length) return reset("Paste at least one CIN or LLPIN, then check again.");
  const seen = new Map();
  results = items.map((item, i) => {
    const r = check(item.code, item.spaced);
    r.line = i + 1;
    if (seen.has(r.code)) {
      r.notes.push(`Same as entry ${seen.get(r.code)}.`);
    } else seen.set(r.code, r.line);
    return r;
  });
  $("message").textContent = results.every(r => r.kind === "Unknown")
    ? "None of these look like a CIN or LLPIN. Check that you pasted the number column, one per line." : "";
  filter = "all";
  $("empty").hidden = true;
  $("output").hidden = false;
  drawCounts();
  draw(true);
  $("output").scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
}

function downloadCsv() {
  // A leading quote stops spreadsheets running pasted text as a formula.
  const cell = v => `"${String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
  const head = ["Entry", "Number", "Status", "Company or LLP", "Listing", "State", "Year", "Company type", "Reason or note"];
  const rows = results.map(r => [r.line, r.code, LABEL[r.status], ...fields(r).map(f => f[1]), [...r.errors, ...(r.spaced ? ["Spaces were removed before checking."] : []), ...r.notes].join(" ")]);
  const csv = "\uFEFF" + [head, ...rows].map(x => x.map(cell).join(",")).join("\r\n");
  const link = el("a");
  link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  link.download = "cin-llpin-results.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

// ---------- Orb ----------
// Built-in orb: a turning ball of dots that leans towards the pointer and pulses on tap.
// The CSS glow behind the canvas stays visible if this script cannot run.
const orbBox = document.getElementById("orb");
const canvas = orbBox ? orbBox.querySelector("canvas") : null;
const light = matchMedia("(max-width: 760px)").matches;
let g = null, W = 0, H = 0, raf = 0, onScreen = true;
let turn = 0, mx = 0, my = 0, tx = 0, ty = 0, pulse = 0;

const POINTS = [];
(function buildPoints() {
  const total = light ? 300 : 520;
  for (let i = 0; i < total; i++) {
    const y = 1 - 2 * (i + 0.5) / total;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const a = i * 2.399963229728653;
    POINTS.push([Math.cos(a) * ring, y, Math.sin(a) * ring, i / total]);
  }
})();

function frame() {
  if (!g || !W || !H) return;
  // On wide screens the canvas is taller than wide, so the ball fills more of it
  // and lines up with the page column. A square canvas (phones) keeps the smaller ball.
  const square = Math.abs(W - H) <= 2;
  const cx = W / 2, cy = H / 2, R = Math.min(W, H) * (square ? 0.36 : 0.45);
  g.clearRect(0, 0, W, H);

  // The glow stops before the nearest canvas edge, so no hard rectangle shows.
  const reach = Math.min(W, H) / 2;
  const glow = g.createRadialGradient(cx, cy, R * 0.2, cx, cy, reach);
  glow.addColorStop(0, "rgba(0, 191, 184, 0.30)");
  glow.addColorStop(0.5, "rgba(0, 150, 146, 0.12)");
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  g.fillStyle = glow;
  g.fillRect(0, 0, W, H);

  const body = g.createRadialGradient(cx - R * 0.35, cy - R * 0.42, R * 0.05, cx, cy, R * 1.02);
  body.addColorStop(0, "rgba(70, 232, 224, 0.34)");
  body.addColorStop(0.45, "rgba(0, 120, 118, 0.20)");
  // A square canvas (phones) gets no dark rim or outline, so the ball has no border.
  body.addColorStop(1, square ? "rgba(0, 22, 22, 0.10)" : "rgba(0, 14, 15, 0.35)");
  g.beginPath();
  g.arc(cx, cy, R, 0, Math.PI * 2);
  g.fillStyle = body;
  g.fill();
  if (!square) {
    g.strokeStyle = "rgba(0, 191, 184, 0.38)";
    g.lineWidth = Math.max(1, R * 0.008);
    g.stroke();
  }

  const cosT = Math.cos(turn), sinT = Math.sin(turn);
  const cosX = Math.cos(ty), sinX = Math.sin(ty);
  const cosY = Math.cos(tx), sinY = Math.sin(tx);
  const persp = 3.4;
  const rr = R * (1 + pulse * 0.14);

  for (let i = 0; i < POINTS.length; i++) {
    const p = POINTS[i];
    let x = p[0] * cosT - p[2] * sinT;
    let z = p[0] * sinT + p[2] * cosT;
    let y = p[1];
    const y1 = y * cosX - z * sinX;
    z = y * sinX + z * cosX;
    y = y1;
    const x1 = x * cosY + z * sinY;
    z = -x * sinY + z * cosY;
    x = x1;

    const scale = persp / (persp - z);
    const front = (z + 1) / 2;
    const size = Math.max(0.9, rr * (0.010 + front * 0.026) * scale);
    const px = cx + x * rr * scale, py = cy + y * rr * scale;
    const lime = p[3] < 0.045 && front > 0.55;
    const color = lime ? "#d9ff8a" : front > 0.62 ? "#8ff3ee" : front > 0.3 ? "#1fd0c8" : "#0a5a5a";

    // A soft halo behind the front dots gives the ball its bloom at every size.
    if (front > 0.45) {
      g.globalAlpha = (front - 0.45) * 0.34;
      g.fillStyle = lime ? "#d9ff8a" : "#2fe0d8";
      g.beginPath();
      g.arc(px, py, size * 2.3, 0, Math.PI * 2);
      g.fill();
    }

    g.globalAlpha = Math.min(1, 0.06 + front * 0.8);
    g.fillStyle = color;
    g.beginPath();
    g.arc(px, py, size, 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;
}

function stopOrb() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }

function tick() {
  raf = 0;
  turn += light ? 0.004 : 0.0032;
  tx += (mx - tx) * 0.06;
  ty += (my - ty) * 0.06;
  pulse = pulse > 0.002 ? pulse * 0.93 : 0;
  frame();
  if (!still && onScreen && !document.hidden) raf = requestAnimationFrame(tick);
}

function startOrb() {
  if (!g || raf || document.hidden || !onScreen) return;
  if (still) frame();
  else raf = requestAnimationFrame(tick);
}

function sizeOrb() {
  if (!g || !canvas.isConnected) return;
  const dpr = Math.min(window.devicePixelRatio || 1, light ? 1.5 : 2);
  W = canvas.clientWidth;
  H = canvas.clientHeight;
  if (!W || !H) return;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  frame();
  startOrb();
}

function initOrb() {
  if (!orbBox || !canvas) return;
  try {
    g = canvas.getContext("2d");
    if (!g) throw new Error("No canvas support");
  } catch (error) {
    g = null;
    canvas.remove();
    orbBox.classList.add("failed");
    return;
  }
  orbBox.classList.add("live");
  sizeOrb();
  if ("ResizeObserver" in window) new ResizeObserver(sizeOrb).observe(orbBox);
  else addEventListener("resize", sizeOrb);

  if (still) return;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(entries => {
      onScreen = entries[0].isIntersecting;
      if (onScreen) startOrb(); else stopOrb();
    }, { threshold: 0.02 }).observe(orbBox);
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden) stopOrb(); else startOrb(); });
  if (!light) {
    addEventListener("pointermove", e => {
      if (e.pointerType === "touch") return;
      mx = (e.clientX / innerWidth - 0.5) * 0.5;
      my = (e.clientY / innerHeight - 0.5) * 0.35;
    }, { passive: true });
  }
  orbBox.addEventListener("pointerdown", () => { pulse = 1; startOrb(); });
}

// ---------- Star glow ----------
// Tiny shining dots that leave the globe and spread over the whole page.
// The header button turns them on or off. With reduced motion they stay still.
const starCanvas = document.getElementById("stars");
const starButton = document.getElementById("starsToggle");
let sg = null, sw = 0, sh = 0, starRaf = 0, starOn = true, starLast = 0, starResize = 0;
const STARS = [];
const STAR_TONES = ["#f4fffd", "#c9fbf6", "#8ff3ee", "#8ff3ee", "#fff1cc"];
const limit = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
try { if (localStorage.getItem("star-glow") === "off") starOn = false; } catch (error) {}

// Where the globe is on the screen right now. When the globe has scrolled away,
// the dots come in from the nearest edge on the globe's side, so they still
// spread over the page top to bottom and left to right.
function starOrigin() {
  const box = orbBox && orbBox.isConnected ? orbBox.getBoundingClientRect() : null;
  if (!box || !box.width || !box.height) return { x: sw / 2, y: sh / 2, r: 0, clamped: false };
  const square = Math.abs(box.width - box.height) <= 2;
  const x = box.left + box.width / 2, y = box.top + box.height / 2;
  const ox = limit(x, 0, sw), oy = limit(y, 0, sh);
  return {
    x: ox, y: oy,
    r: Math.min(box.width, box.height) * (square ? 0.36 : 0.45),
    clamped: Math.abs(ox - x) > 1 || Math.abs(oy - y) > 1
  };
}

function seedStar(s, spread) {
  const o = starOrigin();
  const angle = Math.random() * Math.PI * 2;
  const edge = o.clamped ? 0 : o.r * (0.86 + Math.random() * 0.1);
  s.x0 = o.x + Math.cos(angle) * edge;
  s.y0 = o.y + Math.sin(angle) * edge;
  let tries = 0, tx, ty;
  do {
    tx = -20 + Math.random() * (sw + 40);
    ty = -20 + Math.random() * (sh + 40);
    tries++;
  } while (tries < 8 && Math.hypot(tx - o.x, ty - o.y) < edge + 36);
  s.tx = tx; s.ty = ty;
  const dist = Math.hypot(tx - s.x0, ty - s.y0);
  s.travel = Math.max(1.2, dist / (64 + Math.random() * 110));
  s.life = s.travel + 16 + Math.random() * 26;
  s.age = spread ? Math.random() * s.life : 0;
  s.size = Math.random() < 0.15 ? 1.4 + Math.random() * 0.8 : 0.5 + Math.random() * 0.85;
  s.alpha = 0.5 + Math.random() * 0.5;
  s.tone = STAR_TONES[(Math.random() * STAR_TONES.length) | 0];
  s.twinkle = 0.7 + Math.random() * 1.9;
  s.phase = Math.random() * Math.PI * 6.283;
  s.wobble = 1.5 + Math.random() * 3.5;
  s.speed = 0.14 + Math.random() * 0.3;
  s.sparkle = Math.random() < 0.2;
}

function drawStars(dt) {
  if (!sg) return;
  sg.clearRect(0, 0, sw, sh);
  if (!starOn) return;
  sg.globalCompositeOperation = "lighter";
  for (const s of STARS) {
    if (!still) {
      s.age += dt;
      if (s.age >= s.life) seedStar(s, false);
    }
    const k = still ? 1 : Math.min(1, s.age / s.travel);
    const ease = 1 - Math.pow(1 - k, 2.3);
    let x = s.x0 + (s.tx - s.x0) * ease;
    let y = s.y0 + (s.ty - s.y0) * ease;
    if (!still) {
      const rest = s.age - s.travel;
      if (rest > 0) {
        x += Math.cos(s.phase + rest * s.speed) * s.wobble;
        y += Math.sin(s.phase * 1.7 + rest * s.speed * 0.85) * s.wobble;
      }
    }
    if (x < -14 || x > sw + 14 || y < -14 || y > sh + 14) continue;
    const born = still ? 1 : Math.min(1, s.age / Math.min(0.9, s.travel * 0.55));
    const gone = still ? 1 : Math.min(1, (s.life - s.age) / 2.4);
    const tw = still ? 0.88 : 0.6 + 0.4 * Math.sin(s.phase + s.age * s.twinkle);
    const a = limit(s.alpha * born * gone * tw, 0, 1);
    if (a < 0.01) continue;
    sg.fillStyle = s.tone;
    if (s.sparkle) {
      const arm = s.size * (still ? 3.2 : 3.2 + 0.7 * Math.sin(s.phase + s.age * s.twinkle * 0.6));
      sg.globalAlpha = a * 0.14;
      sg.beginPath();
      sg.arc(x, y, s.size * 3.4, 0, Math.PI * 2);
      sg.fill();
      sg.globalAlpha = a;
      sg.beginPath();
      sg.moveTo(x, y - arm);
      sg.quadraticCurveTo(x, y, x + arm, y);
      sg.quadraticCurveTo(x, y, x, y + arm);
      sg.quadraticCurveTo(x, y, x - arm, y);
      sg.quadraticCurveTo(x, y, x, y - arm);
      sg.fill();
    } else {
      sg.globalAlpha = a * 0.13;
      sg.beginPath();
      sg.arc(x, y, s.size * 3.6, 0, Math.PI * 2);
      sg.fill();
      sg.globalAlpha = a;
      sg.beginPath();
      sg.arc(x, y, s.size, 0, Math.PI * 2);
      sg.fill();
    }
  }
  sg.globalAlpha = 1;
  sg.globalCompositeOperation = "source-over";
}

function starCount() {
  return limit(Math.round(sw * sh / 12000), 44, light ? 64 : 112);
}

function sizeStars() {
  if (!sg) return;
  sw = innerWidth; sh = innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, light ? 1.5 : 2);
  starCanvas.width = Math.round(sw * dpr);
  starCanvas.height = Math.round(sh * dpr);
  sg.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = starCount();
  while (STARS.length < count) STARS.push({});
  STARS.length = count;
  for (const s of STARS) seedStar(s, true);
}

function startStars() {
  if (!sg || !starOn || still || starRaf || document.hidden) return;
  starLast = performance.now();
  starRaf = requestAnimationFrame(starTick);
}

function starTick(now) {
  starRaf = 0;
  if (!starOn || still || document.hidden) return;
  const dt = Math.min(0.05, Math.max(0.001, (now - starLast) / 1000));
  starLast = now;
  drawStars(dt);
  starRaf = requestAnimationFrame(starTick);
}

function setStars(on, save) {
  starOn = on;
  starCanvas.classList.toggle("on", on);
  starButton.setAttribute("aria-pressed", String(on));
  starButton.title = on ? "Turn star glow off" : "Turn star glow on";
  if (save) { try { localStorage.setItem("star-glow", on ? "on" : "off"); } catch (error) {} }
  if (!on) {
    if (starRaf) { cancelAnimationFrame(starRaf); starRaf = 0; }
    return;
  }
  drawStars(0);
  startStars();
}

function initStars() {
  if (!starCanvas || !starButton) return;
  try {
    sg = starCanvas.getContext("2d");
    if (!sg) throw new Error("No canvas support");
  } catch (error) {
    sg = null;
    starCanvas.remove();
    starButton.hidden = true;
    return;
  }
  sizeStars();
  setStars(starOn, false);
  starButton.addEventListener("click", () => setStars(!starOn, true));
  addEventListener("resize", () => {
    clearTimeout(starResize);
    starResize = setTimeout(() => {
      sizeStars();
      if (starOn) { drawStars(0); startStars(); }
    }, 140);
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { if (starRaf) { cancelAnimationFrame(starRaf); starRaf = 0; } }
    else startStars();
  });
}

// ---------- Wiring ----------
$("check").onclick = run;
$("csv").onclick = downloadCsv;
$("more").onclick = () => draw(false);
$("clear").onclick = () => { $("list").value = ""; reset(); say(""); updateCount(); $("list").focus(); };
$("example").onclick = () => {
  $("list").value = "L17110MH1973PLC019786\nU72200KA2020PTC123456\nAAB-1234\nU73100UT2024PTC017735\nL72200UK2O20PTC000000\nX123";
  updateCount();
  run();
};
$("list").addEventListener("input", updateCount);
$("list").addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); run(); }
});
$("paste").onclick = async () => {
  $("message").textContent = "";
  try {
    const text = (await navigator.clipboard.readText()).trim();
    if (!text) { $("message").textContent = "Your clipboard is empty. Copy your numbers, then press Paste again."; return; }
    const box = $("list");
    box.value = [box.value.trim(), text].filter(Boolean).join("\n");
    updateCount();
    box.focus();
  } catch (error) {
    $("list").focus();
    $("message").textContent = "Your browser blocked clipboard access. Press Ctrl+V (Cmd+V on Mac) in the box instead.";
  }
};
$("cta").addEventListener("click", () => {
  if (!matchMedia("(pointer: fine)").matches) return;
  setTimeout(() => $("list").focus({ preventScroll: true }), still ? 0 : 500);
});
updateCount();
initOrb();
initStars();

// ---------- File upload: PDF and CSV ----------
const PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/";
const MAX_MB = 20, MAX_PAGES = 200;

// Find things shaped like a CIN or LLPIN, including broken ones (short, long,
// missing a letter, wrong year). Duplicates are kept so the checker can mark them.
function findNumbers(text) {
  const up = text.toUpperCase().replace(/[–—]/g, "-");
  const found = [];                                        // { start, end, code }
  const add = (start, end, code) => found.push({ start, end, code });

  // A loose CIN shape: optional listing letter, industry digits, state letters,
  // year digits, type letters, serial digits. O and I count as likely digits.
  const cinLike = s => s.length >= 10 && s.length <= 28
    && /^[A-Z]?[0-9OI]{2,8}[A-Z]{1,4}[0-9OI]{1,6}[A-Z]{1,5}[0-9OI]{1,9}$/.test(s);

  // Joining a CIN split over a line break is allowed only across a space or line break.
  const tokens = [...up.matchAll(/[A-Z0-9]+(?:-[A-Z0-9]+)*/g)].map(m => [m[0], m.index, m.index + m[0].length]);
  for (let k = 0; k < tokens.length; k++) {
    const flat = tokens[k][0].replace(/-/g, "");
    if (cinLike(flat)) { add(tokens[k][1], tokens[k][2], flat); continue; }
    let joined = flat, end = tokens[k][2];
    for (let j = k + 1; j < tokens.length && j <= k + 3; j++) {
      if (!/^\s+$/.test(up.slice(tokens[j - 1][2], tokens[j][1]))) break;
      joined += tokens[j][0].replace(/-/g, "");
      end = tokens[j][2];
      if (joined.length > 28) break;
      if (cinLike(joined)) { add(tokens[k][1], end, joined); k = j; break; }
    }
  }

  // LLPIN written right after the word "LLPIN": the hyphen is optional, broken lengths are kept.
  for (const m of up.matchAll(/LLPIN\s*(?:NO\.?|NUMBER)?\s*[:#-]?\s*([A-Z]{2,4}\s?[-–]?\s?[0-9OI]{3,6})(?![A-Z0-9])/g)) {
    const raw = m[1].replace(/[\s–-]/g, "");
    const parts = raw.match(/^([A-Z]+)([0-9OI]+)$/);
    if (parts) add(m.index, m.index + m[0].length, parts[1] + "-" + parts[2]);
  }
  // Without that word we are strict: capitals, a hyphen, and a first letter A.
  for (const m of up.matchAll(/(?<![A-Z0-9-])(?!APR|AUG)A[A-Z]{1,3}\s?[-–]\s?[0-9OI]{3,6}(?![A-Z0-9-])/g)) {
    add(m.index, m.index + m[0].length, m[0].replace(/\s/g, "").replace(/[–—]/g, "-"));
  }
  // Foreign company numbers and very long digit runs (a number that lost all its letters).
  for (const m of up.matchAll(/(?<![A-Z0-9])F\d{5}(?![A-Z0-9])/g)) add(m.index, m.index + m[0].length, m[0]);
  for (const m of up.matchAll(/(?<![A-Z0-9])[0-9]{12,28}(?![A-Z0-9])/g)) add(m.index, m.index + m[0].length, m[0]);

  // Document order; drop a match that sits inside another (like AAB-1234 after "LLPIN:").
  found.sort((a, b) => a.start - b.start || b.end - a.end);
  const out = [];
  let lastEnd = -1;
  for (const f of found) {
    if (f.start < lastEnd) continue;
    out.push(f.code);
    lastEnd = f.end;
  }
  return out;
}

const say = text => {
  const working = /^(Loading the PDF reader|Reading page )/.test(text);
  const tone = working ? "working" : /^(This|The PDF reader|No CINs)/.test(text) ? "error" : "success";
  const msg = $("pdfMessage");
  msg.textContent = text;
  msg.dataset.tone = tone;
  $("dropStatus").hidden = !text;
  $("pdfSpin").hidden = !working;
  $("drop").classList.toggle("busy", working);
  $("drop").setAttribute("aria-busy", working ? "true" : "false");
  $("choose").disabled = working;
  updateCount();
};
let busy = false;

async function readPdf(file) {
  if (!file || busy) return;
  if (file.size > MAX_MB * 1024 * 1024) return say(`This file is larger than ${MAX_MB} MB. Split it, or copy the numbers and paste them.`);
  busy = true;
  let task;
  try {
    // Every real PDF has "%PDF-" near its start, whatever the file is called.
    const start = await file.slice(0, 1024).text();
    if (!start.includes("%PDF-")) return say("This is not a PDF. Choose a .pdf file, or paste the numbers instead.");
    say("Loading the PDF reader…");
    let pdfjs;
    try { pdfjs = await import(PDFJS + "pdf.min.mjs"); }
    catch { return say("The PDF reader could not load. Check your internet connection and reload the page."); }
    pdfjs.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.mjs";

    task = pdfjs.getDocument({ data: await file.arrayBuffer(), isEvalSupported: false });
    const pdf = await task.promise;
    const pages = Math.min(pdf.numPages, MAX_PAGES);
    let text = "", blank = 0;
    for (let n = 1; n <= pages; n++) {
      say(`Reading page ${n} of ${pages}…`);
      const content = await (await pdf.getPage(n)).getTextContent();
      const page = content.items.map(i => (i.str || "") + (i.hasEOL ? "\n" : "")).join("");
      if (!page.trim()) blank++;
      text += page + "\n|\n";                             // "|" stops a match crossing pages
    }

    const notes = [];
    if (pdf.numPages > MAX_PAGES) notes.push(`Only the first ${MAX_PAGES} of ${pdf.numPages} pages were read.`);
    if (blank === pages) return say(["This PDF has no readable text. It is probably a scan. Type or paste the numbers instead.", ...notes].join(" "));
    if (blank) notes.push(`${blank} page(s) had no text and may be scans.`);
    const codes = findNumbers(text);
    if (!codes.length) return say(["No CINs or LLPINs were found in this PDF.", ...notes].join(" "));

    const box = $("list");
    box.value = [box.value.trim(), ...codes].filter(Boolean).join("\n");
    reset();
    say([`Found ${codes.length} number(s) and added them to the box. Compare them with your PDF, then press Check numbers.`, ...notes].join(" "));
    box.focus();
  } catch (error) {
    say(error.name === "PasswordException"
      ? "This PDF is password protected. Save a copy without the password, then try again."
      : "This PDF could not be read. It may be damaged.");
  } finally {
    busy = false;
    task?.destroy();                                       // frees the memory
  }
}

// CSV: split the cells and keep the ones that look like a CIN or LLPIN.
function csvCells(text) {
  const cells = [];
  let cur = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') { cur += '"'; i++; }
        else quoted = false;
      } else cur += ch;
    } else if (ch === '"' && !cur) quoted = true;
    else if (ch === ",") { cells.push(cur); cur = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      cells.push(cur); cur = "";
    } else cur += ch;
  }
  cells.push(cur);
  return cells;
}

// CSV: use the same splitter as the text box for every cell, so broken numbers
// and duplicates stay in the list and names, headers and serial numbers are skipped.
function csvNumbers(text) {
  const codes = [];
  for (const cell of csvCells(text.replace(/^\uFEFF/, ""))) {
    for (const item of splitItems(cell)) codes.push(item.code);
  }
  return codes;
}

async function readCsv(file) {
  if (!file || busy) return;
  if (file.size > MAX_MB * 1024 * 1024) return say(`This file is larger than ${MAX_MB} MB. Split it, or copy the numbers and paste them.`);
  busy = true;
  try {
    const text = await file.text();
    if (text.includes("\0")) return say("This is not a PDF or CSV file. Choose a .pdf or .csv file, or paste the numbers instead.");
    const codes = csvNumbers(text);
    if (!codes.length) return say("No CINs or LLPINs were found in this CSV.");
    const box = $("list");
    box.value = [box.value.trim(), ...codes].filter(Boolean).join("\n");
    reset();
    say(`Found ${codes.length} number(s) in this CSV and added them to the box. Compare them with your file, then press Check numbers.`);
    box.focus();
  } catch (error) {
    say("This CSV could not be read.");
  } finally {
    busy = false;
  }
}

// Pick the reader from the file itself: "%PDF-" near the start means PDF, anything else is tried as CSV.
async function readFile(file) {
  if (!file || busy) return;
  const head = await file.slice(0, 1024).text();
  if (head.includes("%PDF-") || /\.pdf$/i.test(file.name || "")) return readPdf(file);
  return readCsv(file);
}

$("choose").onclick = () => $("file").click();
$("file").onchange = () => { readFile($("file").files[0]); $("file").value = ""; };

// Drag and drop anywhere on the page. Dragging ordinary text still works as usual.
for (const type of ["dragover", "drop"]) {
  addEventListener(type, e => {
    if (!e.dataTransfer.types.includes("Files")) return;
    e.preventDefault();                                    // stops the browser opening the file
    $("drop").classList.toggle("over", type === "dragover");
    if (type === "drop") readFile(e.dataTransfer.files[0]);
  });
}
addEventListener("dragleave", e => { if (!e.relatedTarget) $("drop").classList.remove("over"); });
