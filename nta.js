/* Previous-year papers in an NTA-style exam screen. Uses the globals of index.html. */
const NS_SUB = ["Mathematics", "Physics", "Chemistry"], NS_DUR = 180 * 60;
const NT = { on: false, draft: null, shut: {}, hidePal: false, tick: null };

const css = document.createElement("style");
css.textContent = `
#nta{position:fixed;inset:0;z-index:9999;background:#fff;color:#222;display:flex;flex-direction:column;font:15px Arial,sans-serif;user-select:none;--sf:#fff;--sf2:#f5f5f5;--bd:#ddd;--tx:#222;--mu:#555}
#nta .bar1{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 14px;border-bottom:1px solid #ddd}
#nta .tabs2{display:flex;overflow-x:auto;background:#f1f1f1;flex:none}
#nta button{font:inherit;cursor:pointer;border:1px solid #bbb;background:#fff;color:#222;border-radius:4px;padding:8px 14px}
#nta button.blue{background:#2d70b6;border-color:#2d70b6;color:#fff}
#nta button.grn{background:#4ca82a;border-color:#4ca82a;color:#fff}
#nta button.pur{background:#6f4b9b;border-color:#6f4b9b;color:#fff}
#nta .tabs2 button{border-radius:0;white-space:nowrap;font-size:13px}
#nta .body2{flex:1;display:flex;min-height:0;position:relative}
#nta .left{flex:1;display:flex;flex-direction:column;min-width:0}
#nta .scr{flex:1;overflow:auto;padding:16px 24px}
#nta .info{background:#e4f4fc;padding:12px 16px;margin-bottom:16px;line-height:1.6}
#nta .foot{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;padding:10px 14px;border-top:1px solid #ddd}
#nta .pal{width:310px;background:#e4f4fc;overflow:auto;flex:none;display:flex;flex-direction:column}
#nta .pal h4{margin:0;background:#2d70b6;color:#fff;padding:10px 14px}
#nta .sec{width:100%;text-align:left;background:none;border:0;border-bottom:1px solid #d5e5ee;border-radius:0}
#nta .grid2{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;padding:12px}
#nta .q{height:40px;padding:0;background:linear-gradient(#f6f6f6,#ccc)}
#nta .s1{background:#e04800;color:#fff;border:0;clip-path:polygon(0 0,100% 0,100% 68%,50% 100%,0 68%)}
#nta .s2{background:#2eaa0c;color:#fff;border:0;clip-path:polygon(0 32%,50% 0,100% 32%,100% 100%,0 100%)}
#nta .s3,#nta .s4{background:#7a52a8;color:#fff;border:0;border-radius:50%}
#nta .s4{box-shadow:inset -8px -8px 0 #2eaa0c}
#nta .cur{outline:2px solid #111}
#nta .cur.s1,#nta .cur.s2{outline:0;transform:scale(1.1)}
#nta .opt2{display:flex;gap:14px;align-items:center;padding:14px;cursor:pointer}
#nta .opt2 input{width:22px;height:22px;pointer-events:none;flex:none}
#nta .pad{display:grid;grid-template-columns:repeat(3,80px);gap:8px;background:#eee;padding:10px;width:max-content;margin-top:10px}
#nta .numbox{border:1px solid #111;border-radius:8px;width:276px;height:50px;font-size:22px;padding:0 14px;display:flex;align-items:center}
#nta .cover{position:absolute;inset:0;z-index:5;background:#fff;overflow:auto;padding:24px}
#nta .lock{position:fixed;inset:0;z-index:20;background:#10243a;color:#fff;display:grid;place-content:center;text-align:center;gap:14px;padding:24px}
#nta table{border-collapse:collapse;width:100%}#nta td,#nta th{border:1px solid #ccc;padding:8px;text-align:center}
#nta .leg{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px;background:#fff;font-size:12px}
#nta .leg div{display:flex;gap:6px;align-items:center}#nta .leg div:last-child{grid-column:1/3}
#nta .leg .q{width:34px;height:30px;flex:none;display:grid;place-items:center}
.stem img,.stem svg:not(.katex svg),.opt img,.opt2 img{cursor:zoom-in;max-width:100%}
#nzoom{position:fixed;inset:0;z-index:10001;background:#000d;overflow:auto;display:flex;cursor:zoom-out}
#nzoom>*{margin:auto;background:#fff;padding:12px;width:94vw!important;height:auto!important;max-width:none!important;max-height:none!important}
#nzoom.big>*{width:220vw!important;cursor:zoom-out}
@media(max-width:800px){#nta .pal{position:absolute;right:0;top:0;bottom:0;z-index:3;width:270px}}`;
css.textContent += `
#nta.modern{--sf:inherit;--sf2:inherit;--bd:inherit;--tx:inherit;--mu:inherit;background:var(--bg);color:var(--tx);font-family:system-ui,sans-serif}
#nta.modern .bar1,#nta.modern .foot{background:var(--sf);border-color:var(--bd)}
#nta.modern .tabs2{background:var(--sf2);gap:6px;padding:6px 10px}
#nta.modern button{background:var(--sf);color:var(--tx);border-color:var(--bd);border-radius:10px}
#nta.modern button.blue{background:var(--pr);border-color:var(--pr);color:#fff}
#nta.modern button.grn{background:#15803d;border-color:#15803d;color:#fff}
#nta.modern button.pur{background:#6d28d9;border-color:#6d28d9;color:#fff}
#nta.modern .tabs2 button{border-radius:99px}
#nta.modern .info{background:none;color:var(--mu);padding:0 0 10px;border-bottom:1px solid var(--bd);font-size:13px}
#nta.modern .opt2{border:1px solid var(--bd);background:var(--sf);border-radius:12px;margin:10px 0;max-width:760px}
#nta.modern .opt2:has(:checked){border-color:var(--pr);box-shadow:0 0 0 1px var(--pr)}
#nta.modern .pal,#nta.modern .leg,#nta.modern .cover{background:var(--sf);border-color:var(--bd)}
#nta.modern .pal h4{background:none;color:var(--tx)}
#nta.modern .sec{background:none;border-radius:0}
#nta.modern .pad{background:none;padding-left:0}
#nta.modern .numbox{border-color:var(--bd);background:var(--sf)}
#nta.modern .q{clip-path:none;border-radius:10px;box-shadow:none;transform:none}
#nta.modern .q.s0{background:var(--sf2)}
#nta.modern .q.s1{background:#c2410c;color:#fff}
#nta.modern .q.s2{background:#15803d;color:#fff}
#nta.modern .q.s3,#nta.modern .q.s4{background:#6d28d9;color:#fff}
#nta.modern .q.s4{border-bottom:6px solid #22c55e}
#nta.modern .q.cur{outline:2px solid var(--tx);outline-offset:2px}`;
document.head.append(css);

/* ---- exam screen style (chosen in Settings) ---- */
const ntaStyle = () => lsGet("jee_nta_style") || "nta";
function ntaSetStyle(v) {
  lsSet("jee_nta_style", v);
  show("settings");
}
const baseSettings = rSettings;
rSettings = function () {
  baseSettings();
  $("v-settings").insertAdjacentHTML("afterbegin", `<div class="card"><h2>Exam screen style</h2><p class="sm mu">For JEE Main papers and mock tests. Timer, marking and screen lock work the same in both.</p><div style="display:flex;gap:8px;flex-wrap:wrap">${[["nta", "NTA classic"], ["modern", "Modern"]].map(([v, l]) => `<button class="pill ${ntaStyle() === v ? "on" : ""}" aria-pressed="${ntaStyle() === v}" onclick="ntaSetStyle('${v}')">${l}</button>`).join("")}</div></div>`);
};

/* ---- paper list tab ---- */
function ntaPapers() {
  const m = new Map();
  bank.forEach((q) => {
    if (!q.year || q.type === "multi" || !NS_SUB.includes(q.subject)) return;
    const key = `JEE Main ${q.year}${q.shift ? " " + q.shift : ""}`;
    if (!m.has(key)) m.set(key, { key, year: +q.year, shift: q.shift || "", qs: [] });
    m.get(key).qs.push(q);
  });
  return [...m.values()].sort((a, b) => b.year - a.year || a.key.localeCompare(b.key));
}
function ntaPick(p) {
  const num = (q) => parseInt(String(q.origNum).replace(/\D/g, ""), 10) || 0;
  return NS_SUB.flatMap((s) => ["mcq", "numerical"].flatMap((t) => {
    const l = p.qs.filter((q) => q.subject === s && q.type === t);
    if (!p.shift) l.sort(() => Math.random() - 0.5);
    else l.sort((a, b) => num(a) - num(b));
    return l.slice(0, t === "mcq" ? 20 : 5);
  }));
}
function rPyq() {
  const ps = ntaPapers();
  $("v-pyq").innerHTML = `<div class="card"><h2>JEE Main previous year papers</h2><p class="sm mu">75 questions, 180 minutes, +4 / −1, NTA-style screen. Papers are built from your question bank using each question's <b>year</b> and <b>shift</b>.</p>` +
    (ps.length ? ps.map((p, i) => {
      const n = ntaPick(p).length;
      return `<div style="display:flex;justify-content:space-between;gap:12px;align-items:center;border-top:1px solid var(--bd);padding:12px 0"><div><b>${esc(p.key)}</b><div class="sm mu">${n} of 75 questions${n < 75 ? " (incomplete paper)" : ""}${p.shift ? "" : " · no shift in data, so this is a random set from that year"}</div></div><button class="btn p" onclick="ntaIntro(${i})">Start paper</button></div>`;
    }).join("") : `<p>No papers yet. Import a question bank with <b>year</b> (and ideally <b>shift</b>) on each question.</p>`) +
    `<button class="btn" onclick="$('imp').click()">Import questions</button>${ps.length ? ` <button class="btn d" onclick="ntaRemoveAll()">Remove all papers</button>` : ""}</div>`;
}

function ntaRemoveAll() {
  const qs = ntaPapers().flatMap((p) => p.qs), ids = new Set(qs.map((q) => q.id));
  if (sessions.some((x) => x.qIds.some((id) => ids.has(id))))
    return alert("An unfinished session uses these questions. Finish or delete it in the Sessions tab first.");
  if (prompt(`This removes ${qs.length} questions from all papers, including from Practice and Question Bank.\nYou can restore them under Data & Backup > Deleted chapters.\n\nType DELETE to confirm.`) !== "DELETE") return;
  trash.unshift({ ts: new Date().toISOString(), subject: "All subjects", chapter: "JEE Main papers", questions: clone(qs) });
  trash = trash.slice(0, 20);
  putMeta(LS_TRASH, trash);
  delIds = [...new Set([...delIds, ...ids])];
  putMeta(LS_DEL, delIds);
  bank = bank.filter((q) => !ids.has(q.id));
  idbSet(LS_BANK, bank);
  autoBackup();
  toast(`Removed ${qs.length} questions`);
  show("pyq");
}

/* ---- screen, fullscreen lock, keyboard block ---- */
function ntaRoot() {
  let e = $("nta");
  if (!e) { e = document.createElement("div"); e.id = "nta"; document.body.append(e); }
  e.className = ntaStyle() === "modern" ? "modern" : "";
  return e;
}
const canFS = () => !!document.documentElement.requestFullscreen;
async function ntaFS() {
  try {
    await document.documentElement.requestFullscreen();
    await navigator.keyboard?.lock?.(); // Chrome/Edge: Esc must then be held to leave
  } catch {}
}
["keydown", "keypress", "keyup"].forEach((t) => window.addEventListener(t, (e) => {
  if (NT.on) { e.preventDefault(); e.stopImmediatePropagation(); }
}, true));
["contextmenu", "copy", "cut", "paste", "selectstart", "dragstart"].forEach((t) => document.addEventListener(t, (e) => NT.on && e.preventDefault(), true));
window.addEventListener("beforeunload", (e) => { if (NT.on) { saveAct(); e.preventDefault(); e.returnValue = ""; } });
function ntaLock() {
  if (!NT.on || $("nlock")) return;
  const d = document.createElement("div");
  d.id = "nlock"; d.className = "lock";
  d.innerHTML = `<h2>Test screen locked</h2><p>Return to full screen to continue. The timer is still running.</p><button class="blue" onclick="ntaUnlock()">Return to test</button>`;
  ntaRoot().append(d);
}
async function ntaUnlock() {
  await ntaFS();
  if (document.fullscreenElement || !canFS()) $("nlock")?.remove();
}
function ntaViolation() {
  if (!NT.on || !act) return;
  act.violations = (act.violations || 0) + 1;
  saveAct(); ntaLock();
}
document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) ntaViolation(); });
document.addEventListener("visibilitychange", () => { if (document.hidden && !$("nlock")) ntaViolation(); });

/* ---- instructions ---- */
const NS_RULES = `<h3>General instructions</h3><ol style="line-height:1.9">
<li>Duration is <b>180 minutes</b>. The paper has <b>75 questions</b>.</li>
<li>The countdown timer is at the top right. At zero the examination is submitted by itself.</li>
<li>Mathematics, Physics and Chemistry each have Section I (20 MCQs) and Section II (5 numerical value questions).</li>
<li>Marking: +4 correct, −1 wrong, 0 unanswered.</li>
<li>Palette: grey = not visited, orange = not answered, green = answered, purple = marked for review. Purple with green = answered and marked, which <b>is evaluated</b>.</li>
<li>Your answer is saved only by <b>Save &amp; Next</b> or a <b>Mark for Review</b> button. Clicking a palette number does not save it.</li>
<li>The keyboard is disabled. Use the on-screen keypad for numerical answers.</li>
<li>Leaving full screen or switching tabs locks the screen and is recorded.</li></ol>`;
function ntaIntro(i) {
  const p = i < 0 ? { key: "JEE Main Mock" } : ntaPapers()[i];
  ntaRoot().innerHTML = `<div class="scr"><h2>${esc(p.key)}</h2>${NS_RULES}</div><div class="foot"><label><input type="checkbox" id="nagree" style="width:auto" onchange="$('ngo').disabled=!this.checked"> I have read and understood the instructions.</label><span><button onclick="$('nta').remove()">Cancel</button> <button class="blue" id="ngo" disabled onclick="ntaBegin(${i})">Proceed</button></span></div>`;
}
function ntaBegin(i) {
  const p = i < 0 ? { key: "JEE Main Mock" } : ntaPapers()[i];
  ntaFS();
  start(i < 0 ? mockPick() : ntaPick(p), "test", p.key, { nta: 1, dur: NS_DUR });
}
function ntaEnter() {
  act.endAt = act.endAt || Date.now() + NS_DUR * 1000;
  NT.on = true; NT.shut = {}; NT.last = Date.now();
  if (window.innerWidth < 800) NT.hidePal = true;
  ntaGo(act.idx);
  if (canFS() && !document.fullscreenElement) { ntaFS(); setTimeout(() => !document.fullscreenElement && ntaLock(), 800); }
  clearInterval(NT.tick);
  NT.tick = setInterval(ntaTick, 500);
  ntaTick();
}
function ntaTick() {
  if (!act || !NT.on) return;
  const d = Math.floor((Date.now() - NT.last) / 1000), id = act.qIds[act.idx];
  if (d) { act.timeSpent[id] = (act.timeSpent[id] || 0) + d; NT.last += d * 1000; saveActSoon(); }
  act.remainingSec = Math.max(0, Math.ceil((act.endAt - Date.now()) / 1000));
  const e = $("ntime");
  if (e) e.textContent = "Remaining Time " + fmt(act.remainingSec);
  if (!act.remainingSec) finalize(true);
}
function ntaExit() {
  NT.on = false;
  clearInterval(NT.tick);
  navigator.keyboard?.unlock?.();
  $("nta")?.remove();
}

/* ---- question screen ---- */
const ntaSec = (q) => `PART-${NS_SUB.indexOf(q.subject) + 1} : ${q.subject.toUpperCase()}(SECTION-${q.type === "numerical" ? "II" : "I"})`;
function ntaGroups() {
  const g = new Map();
  sq().forEach((q, i) => { const k = ntaSec(q); if (!g.has(k)) g.set(k, []); g.get(k).push([q, i]); });
  return [...g];
}
function ntaGo(i) {
  act.idx = i;
  const q = cur();
  if (!act.statuses[q.id]) act.statuses[q.id] = 1;
  NT.draft = act.responses[q.id];
  NT.shut = Object.fromEntries(ntaGroups().map(([k]) => [k, k !== ntaSec(q)]));
  ntaDraw(); saveAct();
}
function ntaDraw() {
  const q = cur(), groups = ntaGroups(), num = q.type === "numerical",
    n = groups.find(([k]) => k === ntaSec(q))[1].findIndex(([, i]) => i === act.idx) + 1;
  const body = num
    ? `<div class="numbox">${esc(NT.draft ?? "")}</div><div class="pad"><button style="grid-column:1/4" onclick="ntaKey('back')">backspace</button>${[7,8,9,4,5,6,1,2,3,0,".","-"].map((k) => `<button onclick="ntaKey('${k}')">${k}</button>`).join("")}<button style="grid-column:1/4" onclick="ntaKey('clear')">Clear all</button></div>`
    : q.options.map((o, i) => `<div class="opt2" onclick="ntaOpt('${"ABCD"[i]}')"><input type="radio" tabindex="-1" ${NT.draft === "ABCD"[i] ? "checked" : ""}><div>${lt(o)}</div></div>`).join("");
  const old = $("nscr")?.dataset.q === q.id ? $("nscr").scrollTop : 0;
  ntaRoot().innerHTML = `<div class="bar1"><b>${esc(act.title)}</b><span style="display:flex;gap:14px;align-items:center"><b id="ntime">Remaining Time ${fmt(act.remainingSec)}</b><span style="font-size:28px">👤</span><span>Candidate</span></span></div>
<div class="tabs2">${groups.map(([k, l]) => `<button class="${k === ntaSec(q) ? "blue" : ""}" onclick="ntaGo(${l[0][1]})">${k}</button>`).join("")}</div>
<div class="body2"><div class="left"><div class="foot"><b>Question ${n}</b><span><button onclick="ntaCover('paper')">Question paper</button> <button onclick="ntaCover('rules')">Instructions</button> <button onclick="$('nscr').scrollTop=1e6">↓</button> <button onclick="$('nscr').scrollTop=0">↑</button> <button onclick="NT.hidePal=!NT.hidePal;ntaDraw()">${NT.hidePal ? "&lt;" : "&gt;"}</button></span></div>
<div class="scr" id="nscr" data-q="${esc(q.id)}"><div class="info">${num ? "Numerical value question. Enter your answer with the on-screen keypad." : "Only one option is correct."}<br>Full marks: +4 &nbsp; Zero marks: 0 &nbsp; Negative marks: −1</div>${qBody(q)}${body}</div>
<div class="foot"><span><button class="grn" onclick="ntaSave(0,1)">Save &amp; Next</button> <button onclick="ntaClear()">Clear Response</button> <button class="pur" onclick="ntaSave(1,0)">Save &amp; Mark for Review</button> <button class="pur" onclick="ntaSave(1,1)">Mark for Review &amp; Next</button></span></div>
<div class="foot"><span><button ${act.idx ? "" : "disabled"} onclick="ntaGo(act.idx-1)">&lt;&lt; Back</button> <button ${act.idx < act.qIds.length - 1 ? "" : "disabled"} onclick="ntaGo(act.idx+1)">Next &gt;&gt;</button></span><button class="blue" onclick="ntaCover('submit')">Submit</button></div></div>
${NT.hidePal ? "" : `<div class="pal"><div class="leg">${[[0,"Not Visited"],[1,"Not Answered"],[2,"Answered"],[3,"Marked for Review"],[4,"Answered & Marked for Review (will be evaluated)"]].map(([s,t])=>`<div><span class="q s${s}">${act.qIds.filter((id)=>(act.statuses[id]||0)===s).length}</span>${t}</div>`).join("")}</div><h4>Question Palette</h4>${groups.map(([k, l]) => `<button class="sec" data-k="${k}" onclick="NT.shut[this.dataset.k]=!NT.shut[this.dataset.k];ntaDraw()">${k}</button>${NT.shut[k] ? "" : `<div class="grid2">${l.map(([x, i], j) => `<button class="q s${act.statuses[x.id] || 0} ${i === act.idx ? "cur" : ""}" onclick="ntaGo(${i})">${j + 1}</button>`).join("")}</div>`}`).join("")}</div>`}</div>`;
  $("nscr").scrollTop = old;
  math($("nscr"));
}
function ntaOpt(l) { NT.draft = NT.draft === l ? null : l; ntaDraw(); }
function ntaKey(k) {
  let v = String(NT.draft ?? "");
  if (k === "back") v = v.slice(0, -1);
  else if (k === "clear") v = "";
  else if (k === "-") v = v.startsWith("-") ? v.slice(1) : "-" + v;
  else if (!(k === "." && v.includes(".")) && v.length < 12) v += k;
  NT.draft = v || null;
  ntaDraw();
}
function ntaSave(mark, next) {
  const q = cur(), has = hasAns(NT.draft, q.type) && !["-", "."].includes(NT.draft);
  act.responses[q.id] = has ? NT.draft : null;
  act.statuses[q.id] = mark ? (has ? 4 : 3) : has ? 2 : 1;
  if (next) ntaGo((act.idx + 1) % act.qIds.length);
  else { saveAct(); ntaDraw(); }
}
function ntaClear() {
  const q = cur();
  NT.draft = act.responses[q.id] = null;
  act.statuses[q.id] = 1;
  saveAct(); ntaDraw();
}
function ntaCover(kind) {
  const d = document.createElement("div");
  d.className = "cover";
  const back = `<button class="blue" onclick="this.closest('.cover').remove()">Back to test</button>`;
  if (kind === "rules") d.innerHTML = NS_RULES + back;
  else if (kind === "paper") d.innerHTML = back + sq().map((q, i) => `<hr><b>${i + 1}. ${esc(q.subject)}</b>${qBody(q)}${q.type === "mcq" ? q.options.map((o, j) => `<div>(${j + 1}) ${lt(o)}</div>`).join("") : ""}`).join("") + "<br>" + back;
  else d.innerHTML = `<h3>Exam summary</h3><table><tr><th>Section</th><th>Questions</th><th>Answered</th><th>Not answered</th><th>Marked</th><th>Answered &amp; marked</th><th>Not visited</th></tr>${ntaGroups().map(([k, l]) => `<tr><td>${k}</td><td>${l.length}</td>${[2, 1, 3, 4, 0].map((s) => `<td>${l.filter(([q]) => (act.statuses[q.id] || 0) === s).length}</td>`).join("")}</tr>`).join("")}</table><p>Are you sure you want to submit? You cannot change answers afterwards.</p><button class="blue" onclick="finalize(false)">Yes, submit</button> ${back.replace("Back to test", "No")}`;
  document.querySelector("#nta .body2").append(d);
  math(d);
}

/* ---- tap a picture to zoom: tap again for bigger, third tap closes (works on every screen) ---- */
document.addEventListener("click", (e) => {
  const z = $("nzoom");
  if (z) {
    e.preventDefault(); e.stopPropagation();
    if (e.target !== z && !z.classList.contains("big")) z.classList.add("big");
    else z.remove();
    return;
  }
  let pic = e.target.closest("img, svg");
  while (pic?.parentElement?.closest("svg")) pic = pic.parentElement.closest("svg");
  if (!pic || pic.closest(".katex") || !pic.closest(".stem, .opt, .opt2")) return;
  e.preventDefault(); e.stopPropagation();
  const d = document.createElement("div"), c = pic.cloneNode(true);
  d.id = "nzoom";
  if (c.tagName.toLowerCase() === "svg" && !c.getAttribute("viewBox")) {
    const r = pic.getBoundingClientRect();
    c.setAttribute("viewBox", `0 0 ${r.width} ${r.height}`);
  }
  d.append(c);
  document.body.append(d);
}, true);
