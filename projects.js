/* ============================================================
   HOW TO EDIT YOUR PORTFOLIO (30 seconds each)

   ADD A PROJECT: copy the TEMPLATE at the bottom of PORTFOLIO_PROJECTS,
   paste it above, remove the comment marks, give it a unique `id`.
   REAL PHOTOS: save images in /assets and match the paths in `cover` and
   `images` (e.g. assets/lamarzocco-cover.jpg). Missing files show a styled
   placeholder with the path, so nothing breaks.
   VIDEO: set `video` to a normal YouTube or Vimeo link, or "" for none.
   (A project with a video shows the cursor label PLAY REEL.)
   GITHUB: set `github` to your live link to show "View Live Project".
   METRICS: `metrics: [{ k: "label", v: "verified value" }]`. Real numbers only.
   DESK: edit the DESK list to change the draggable objects. x/y are percent
   positions, r is the rotation. Stills use assets/still-1.jpg to still-3.jpg.
   LAB: edit LAB to change the three X-ray scenarios.
   ============================================================ */

const PORTFOLIO_PROJECTS = [
  {
    id: "la-marzocco", title: "La Marzocco", short: "La Marzocco", place: "Florence", categories: ["Brand Communications"], year: "2025",
    hook: "Supporting an iconic Italian espresso brand with hospitality storytelling and reporting teams could read at a glance.",
    cover: "assets/lamarzocco-cover.jpg", images: ["assets/lamarzocco-1.jpg", "assets/lamarzocco-2.jpg"], video: "", github: "",
    brief: "La Marzocco is an iconic Italian luxury espresso brand. The role sat between brand communications and hospitality: how the brand is presented to guests and how campaign activity is tracked.",
    approach: "Treat heritage as a living asset. Keep campaign messages and hospitality presentation consistent with the brand's craft-led identity, and make reporting simple enough for a team to keep using.",
    execution: "Campaign execution, hospitality brand presentation, and Excel reporting systems that improved team visibility.",
    metrics: [{ k: "Reporting", v: "[Add result]" }, { k: "Campaigns", v: "[Add number]" }],
    tags: ["Brand Communications", "Hospitality", "Excel Reporting"]
  },
  {
    id: "ecodolomitesgt", title: "ECOdolomitesGT", short: "ECOdolomitesGT", place: "Trento · FIA Electric Mobility Rally", categories: ["Luxury & Automotive", "Event Communications"], year: "2026",
    hook: "One FIA-sanctioned electric rally, many audiences, one clear line of communication.",
    cover: "assets/ecodolomites-cover.jpg", images: ["assets/ecodolomites-1.jpg", "assets/ecodolomites-2.jpg"], video: "", github: "",
    brief: "ECOdolomitesGT is an FIA-sanctioned electric vehicle regularity rally. Communications had to serve international competitors, officials and organizers at once.",
    approach: "Give every stakeholder group the right information in the right tone, and treat sponsor research as part of the communications plan.",
    execution: "Event communications and competitor relations, multi-stakeholder messaging, sponsor research and live social updates.",
    metrics: [{ k: "Competitors supported", v: "[Add number]" }, { k: "Social reach", v: "[Add number]" }],
    tags: ["Event Communications", "Competitor Relations", "Electric Mobility"]
  },
  {
    id: "luxury-spec", title: "Luxury Automotive & Lifestyle Spec Campaign", short: "Luxury Spec Campaign", place: "Concept", categories: ["Luxury & Automotive", "Visual Direction"], year: "2026",
    hook: "Italian automotive heritage, sensory sound design and a psychology hook, in 9:16 and widescreen.",
    cover: "assets/spec-campaign-cover.jpg", images: ["assets/spec-moodboard.jpg", "assets/spec-storyboard.jpg"], video: "", github: "",
    brief: "An independent, speculative concept (not a client commission) showing how a luxury automotive brand could tell one story across vertical and widescreen formats.",
    approach: "Start with the human hook, then layer heritage aesthetics and sensory sound design so the film is felt before it is understood.",
    execution: "Visual direction, mood board and a commercial concept in 9:16 and widescreen.",
    metrics: [{ k: "Formats", v: "9:16 + 16:9" }, { k: "Deliverables", v: "Board + concept" }],
    tags: ["Visual Direction", "Mood Board", "Sound Design"]
  },
  {
    id: "mwithablog", title: "mwithablog", short: "mwithablog", place: "Instagram & LinkedIn", categories: ["Brand Communications"], year: "Ongoing",
    hook: "Personal finance in plain English, shaped by behavioral hooks and audience feedback.",
    cover: "assets/mwithablog-cover.jpg", images: ["assets/mwithablog-1.jpg", "assets/mwithablog-2.jpg"], video: "", github: "",
    brief: "A content page that makes personal finance readable for people who find the subject intimidating.",
    approach: "Lead with behavioral psychology hooks, explain in plain English, and let engagement decide what to repeat.",
    execution: "Content positioning, weekly essays and engagement-driven iteration.",
    metrics: [{ k: "Followers", v: "[Add verified]" }, { k: "Engagement", v: "[Add verified]" }],
    tags: ["Content Positioning", "Behavioral Growth", "Editorial"]
  },
  {
    id: "production-reel", title: "Video Shooting, Editing & Interactive GitHub Builds", short: "Video & GitHub Builds", place: "Production reel & web prototypes", categories: ["Video & Visuals", "Tech & GitHub Builds"], year: "2025–2026",
    hook: "From location shoot to finished edit to a working prototype on GitHub.",
    cover: "assets/production-cover.jpg", images: ["assets/production-1.jpg", "assets/production-2.jpg"],
    video: "",   // paste a YouTube or Vimeo link
    github: "",  // e.g. "https://yourname.github.io/project"
    brief: "A showcase of the full production chain, from capture to delivery, plus the web tools built to present it.",
    approach: "Own the whole chain so the idea stays intact from first frame to final export.",
    execution: "Location shooting, Premiere Pro and CapCut editing, Photoshop and Canva visual systems, and interactive web tools hosted on GitHub.",
    metrics: [{ k: "Reel", v: "[Add link]" }, { k: "Live builds", v: "[Add number]" }],
    tags: ["Premiere Pro", "CapCut", "Photoshop", "Canva", "GitHub"]
  }

  /* ---------------- TEMPLATE: copy, paste above, remove the comment marks ----------------
  ,{
    id: "unique-slug", title: "Project Name", short: "Short Name", place: "City or Format",
    categories: ["Brand Communications"], year: "2026", hook: "One-line strategic hook.",
    cover: "assets/your-cover.jpg", images: ["assets/your-1.jpg"], video: "", github: "",
    brief: "Context.", approach: "Strategy.", execution: "What you made and did.",
    metrics: [{ k: "Metric", v: "Verified value" }], tags: ["Tag"]
  }
  ---------------------------------------------------------------------------------------- */
];

/* Draggable desk objects. type: pass | still | stub | sticker */
const DESK = [
  { type: "pass", x: 5, y: 8, r: -7 },
  { type: "still", src: "assets/still-1.jpg", cap: "FLORENCE", x: 27, y: 6, r: 5 },
  { type: "still", src: "assets/still-2.jpg", cap: "TRENTO", x: 43, y: 30, r: -4 },
  { type: "still", src: "assets/still-3.jpg", cap: "LAKE COMO", x: 63, y: 8, r: 7 },
  { type: "stub", x: 8, y: 62, r: -3 },
  { type: "sticker", text: "Brand Strategy", c: "rosso", x: 40, y: 72, r: 6 },
  { type: "sticker", text: "Consumer Psychology", c: "gold", x: 62, y: 58, r: -5 },
  { type: "sticker", text: "Vibe-Coded", c: "teal", x: 74, y: 80, r: 4 }
];

/* X-ray Hook Lab scenarios (illustrative rewrites, not client copy) */
const LAB = [
  { tab: "Espresso Heritage", generic: "Premium espresso machines crafted with passion and excellence.", sub: "Buy now for the ultimate coffee experience.", trigger: "PROVENANCE → BELONGING", hook: "Some machines are bought. Others are inherited.", why: "Heritage becomes identity: the buyer joins a lineage instead of shopping a spec sheet." },
  { tab: "Electric Rally", generic: "Join the future of electric mobility at our exciting rally event!", sub: "Register today. Limited spots available.", trigger: "NOVELTY + SOCIAL PROOF", hook: "Silent engines. Loud ambition.", why: "A paradox earns attention; named teams on the entry list do the persuading." },
  { tab: "Plain-English Finance", generic: "Learn how to manage your money better with our tips.", sub: "Save more and spend less today.", trigger: "RECOGNITION → TINY ACTION", hook: "Payday gone by the 12th? Fix it in one tap.", why: "Name the exact moment, then shrink the ask until it is easy to do." }
];

/* ============================================================
   ENGINE — you should not need to edit below this line
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const root = document.documentElement, body = document.body;
const fine = matchMedia("(pointer:fine)").matches, calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const MAILS = { brand: "mwithablog7@gmail.com", jobs: "muskanhaldankar07@gmail.com" };
const photo = (src, alt, cls = "") => `<figure class="ph ${cls}" data-path="${esc(src)}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></figure>`;
document.addEventListener("error", (e) => { if (e.target.tagName === "IMG") e.target.closest(".ph")?.classList.add("missing"); }, true);
function embedUrl(u) {
  if (!u) return "";
  let m = u.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{11})/);
  if (m) return `https://www.youtube.com/embed/${m[1]}`;
  m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return m ? `https://player.vimeo.com/video/${m[1]}` : "";
}
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 1800); }

/* ---- 1. Preloader ---- */
function preload() {
  const pre = $("#pre"), done = () => { pre.remove(); body.classList.remove("lock"); body.classList.add("ready"); };
  if (calm) return done();
  const t0 = performance.now(), D = 1900;
  (function f(t) {
    const p = clamp((t - t0) / D, 0, 1), e = 1 - Math.pow(1 - p, 2.2);
    $("#pct").textContent = String(Math.round(e * 100)).padStart(2, "0");
    if (p < 1) return requestAnimationFrame(f);
    pre.classList.add("flashing");
    setTimeout(() => { pre.classList.add("open"); setTimeout(done, 1000); }, 320);
  })(t0);
}

/* ---- Project index + lookbook drawer ---- */
function renderIndex() {
  $("#index").innerHTML = PORTFOLIO_PROJECTS.map((p, i) => {
    const w = (p.short || p.title).split(" ");
    return `<li><button class="row" data-id="${esc(p.id)}" data-cursor="${p.video ? "PLAY REEL" : "READ BRIEF"}">
      <span class="n mono muted">${String(i + 1).padStart(2, "0")}</span>
      <span class="t"><b>${esc(w[0])}</b>${w.length > 1 ? " <i>" + esc(w.slice(1).join(" ")) + "</i>" : ""}</span>
      <span class="m mono muted">${esc(p.categories[0].toUpperCase())} · ${esc(p.year)}</span></button></li>`;
  }).join("");
}
function openProject(id) {
  const p = PORTFOLIO_PROJECTS.find((x) => x.id === id); if (!p) return;
  const v = embedUrl(p.video), w = p.title.split(" ");
  $("#lb-body").innerHTML = `
    <div class="lb-hero">${photo(p.cover, p.title)}<div><p class="mono">${esc(p.categories.join(" / "))} · ${esc(p.year)} · ${esc(p.place)}</p>
      <h2><b>${esc(w[0])}</b>${w.length > 1 ? " <i>" + esc(w.slice(1).join(" ")) + "</i>" : ""}</h2></div></div>
    <div class="lb-cols">
      <section><h4>The Brief / Context</h4><p>${esc(p.brief)}</p></section>
      <section><h4>Strategic Approach</h4><p>${esc(p.approach)}</p></section>
      <section class="wide"><h4>Execution &amp; Visuals</h4><p>${esc(p.execution)}</p>
        ${p.images.length ? `<div class="gal">${p.images.map((s, i) => photo(s, `${p.title} visual ${i + 1}`)).join("")}</div>` : ""}
        ${v ? `<div class="video"><iframe src="${v}" title="${esc(p.title)} video" allowfullscreen loading="lazy"></iframe></div>` : ""}
        ${p.github ? `<a class="btn primary" href="${esc(p.github)}" target="_blank" rel="noopener">View Live Project</a>` : ""}</section>
      <section class="wide"><h4>Strategic Metrics</h4><div class="metrics">${p.metrics.map((m) => `<div><b>${esc(m.v)}</b><span class="mono muted">${esc(m.k)}</span></div>`).join("")}</div>
        <div class="chips">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div></section>
    </div>`;
  root.classList.add("drawer-open"); $("#prev").classList.remove("on");
  $("#lb").showModal(); $("#lb").scrollTop = 0; history.replaceState(null, "", "#" + id);
}
function closeDrawer() { $("#lb").close(); }
$("#lb").addEventListener("close", () => { root.classList.remove("drawer-open"); history.replaceState(null, "", location.pathname); });

/* ---- 3. Desk physics ---- */
const items = []; let zTop = 10;
function buildDesk() {
  const desk = $("#desk");
  DESK.forEach((d) => {
    const e = document.createElement("div");
    e.className = "it " + ({ pass: "pass", still: "pol", stub: "stub", sticker: "stk" }[d.type]);
    e.dataset.cursor = "DRAG"; e.dataset.lock = ""; e.style.left = d.x + "%"; e.style.top = d.y + "%";
    if (d.type === "pass") e.innerHTML = `<div class="holo"></div><p class="mono">FIA ELECTRIC MOBILITY RALLY</p><b>VVIP</b><i>Paddock Pass</i><p class="mono">ECOdolomitesGT · TRENTO</p>`;
    else if (d.type === "still") e.innerHTML = `${photo(d.src, d.cap)}<span class="mono">${esc(d.cap)}</span>`;
    else if (d.type === "stub") e.innerHTML = `<div><span class="mono">BOARDING PASS</span><b>Florence → EU</b></div><div class="mono">GATE<br>HIRE</div>`;
    else { e.innerHTML = `<span>${esc(d.text)}</span>`; e.dataset.c = d.c; }
    desk.append(e);
    const it = { e, r0: d.r, r: d.r, x: 0, y: 0, vx: 0, vy: 0, vr: 0, tx: 0, ty: 0, hx: 0, hy: 0, hover: false, drag: false, lx: 0, ly: 0, lt: 0 };
    items.push(it);
    e.addEventListener("pointerdown", (ev) => { it.drag = true; it.lx = ev.clientX; it.ly = ev.clientY; it.vx = it.vy = it.vr = 0; it.lt = performance.now(); e.setPointerCapture(ev.pointerId); e.style.zIndex = ++zTop; e.classList.add("held"); });
    e.addEventListener("pointermove", (ev) => {
      const r = e.getBoundingClientRect(); it.hx = (ev.clientX - r.left) / r.width - 0.5; it.hy = (ev.clientY - r.top) / r.height - 0.5; it.hover = true;
      if (it.drag) { const dx = ev.clientX - it.lx, dy = ev.clientY - it.ly; it.x += dx; it.y += dy; it.vx = dx; it.vy = dy; it.lx = ev.clientX; it.ly = ev.clientY; it.lt = performance.now(); }
    });
    const up = () => { if (!it.drag) return; it.drag = false; e.classList.remove("held"); if (performance.now() - it.lt > 80) it.vx = it.vy = 0; it.vr = clamp(it.vx * 0.4, -12, 12); };
    e.addEventListener("pointerup", up); e.addEventListener("pointercancel", up);
    e.addEventListener("pointerleave", () => { it.hover = false; });
  });
}
function stepDesk() {
  const desk = $("#desk"), W = desk.clientWidth, H = desk.clientHeight;
  items.forEach((it) => {
    const e = it.e;
    if (!it.drag) { it.x += it.vx; it.y += it.vy; it.r += it.vr; it.vx *= 0.95; it.vy *= 0.95; it.vr *= 0.94; if (Math.abs(it.vx) < 0.05) it.vx = 0; if (Math.abs(it.vy) < 0.05) it.vy = 0; }
    const l = e.offsetLeft + it.x, t = e.offsetTop + it.y, w = e.offsetWidth, h = e.offsetHeight;
    if (l < 0) { it.x -= l; if (!it.drag) it.vx = Math.abs(it.vx) * 0.6; }
    if (l + w > W) { it.x -= l + w - W; if (!it.drag) it.vx = -Math.abs(it.vx) * 0.6; }
    if (t < 0) { it.y -= t; if (!it.drag) it.vy = Math.abs(it.vy) * 0.6; }
    if (t + h > H) { it.y -= t + h - H; if (!it.drag) it.vy = -Math.abs(it.vy) * 0.6; }
    const moving = it.drag || Math.abs(it.vx) + Math.abs(it.vy) > 1;
    const ttx = moving ? clamp(-it.vy * 1.5, -25, 25) : it.hover ? -it.hy * 28 : 0;
    const tty = moving ? clamp(it.vx * 1.5, -25, 25) : it.hover ? it.hx * 28 : 0;
    it.tx += (ttx - it.tx) * 0.15; it.ty += (tty - it.ty) * 0.15;
    e.style.transform = `translate(${it.x}px,${it.y}px) rotate(${it.r}deg) rotateX(${it.tx}deg) rotateY(${it.ty}deg)`;
  });
}
function resetDesk() {
  items.forEach((it) => { it.x = it.y = it.vx = it.vy = it.vr = 0; it.r = it.r0; it.e.classList.add("reset"); });
  setTimeout(() => items.forEach((it) => it.e.classList.remove("reset")), 850);
}

/* ---- 4. X-ray lab ---- */
let labI = 0;
function renderLab() {
  $("#labtabs").innerHTML = LAB.map((l, i) => `<button role="tab" data-lab="${i}" aria-selected="${i === labI}">${esc(l.tab)}</button>`).join("");
  const l = LAB[labI];
  $("#lab").innerHTML = `<div class="gen"><p class="mono">GENERIC CORPORATE COPY</p><h3>${esc(l.generic)}</h3><p>${esc(l.sub)}</p></div>
    <div class="rev"><p class="mono">HIDDEN TRIGGER · ${esc(l.trigger)}</p><h3>${esc(l.hook)}</h3><p>${esc(l.why)}</p></div><span class="lens"></span>`;
}
function lensMove(ev) { const lab = $("#lab"), r = lab.getBoundingClientRect(); lab.style.setProperty("--mx", ev.clientX - r.left + "px"); lab.style.setProperty("--my", ev.clientY - r.top + "px"); }
$("#lab").addEventListener("pointermove", lensMove); $("#lab").addEventListener("pointerdown", lensMove);

/* ---- 6. Dock ---- */
const POPS = {
  jump: () => [["Top", "#top"], ["The Desk", "#desk-s"], ["Hook Lab", "#lab-s"], ["Index of Work", "#work"], ["Contact", "#contact"]].map(([t, h]) => `<a class="pb" href="${h}">${t}</a>`).join(""),
  mail: () => `<button class="pb mag" data-copy="${MAILS.brand}" data-cursor="COPY EMAIL"><small class="mono">BRAND / CREATIVE PROJECTS</small>${MAILS.brand}</button>
    <button class="pb mag" data-copy="${MAILS.jobs}" data-cursor="COPY EMAIL"><small class="mono">FULL-TIME EU ROLES</small>${MAILS.jobs}</button>
    <div class="pr"><a class="pb" href="assets/Muskan_Haldankar_CV.pdf" download>Download CV</a><a class="pb" href="https://linkedin.com/in/muskanhaldankar" target="_blank" rel="noopener">LinkedIn</a><a class="pb" href="https://github.com/mwithablog7" target="_blank" rel="noopener">GitHub</a></div>`
};
function closePop() { $("#pop").classList.remove("on"); $$("[data-pop]").forEach((b) => b.setAttribute("aria-expanded", "false")); }

/* ---- Clicks ---- */
document.addEventListener("click", (e) => {
  const q = (s) => e.target.closest(s); let el;
  if ((el = q(".row"))) openProject(el.dataset.id);
  else if ((el = q("[data-lab]"))) { labI = +el.dataset.lab; renderLab(); }
  else if ((el = q("[data-atm]"))) { root.dataset.atm = el.dataset.atm; $$("[data-atm]").forEach((b) => b.setAttribute("aria-pressed", b === el)); }
  else if ((el = q("#tg-grid"))) el.setAttribute("aria-pressed", body.classList.toggle("showgrid"));
  else if ((el = q("#tg-grain"))) el.setAttribute("aria-pressed", !body.classList.toggle("nograin"));
  else if ((el = q("[data-copy]"))) {
    const a = el.dataset.copy, ok = () => toast("Copied! ✨");
    (navigator.clipboard ? navigator.clipboard.writeText(a) : Promise.reject()).then(ok).catch(() => { const i = document.createElement("textarea"); i.value = a; body.append(i); i.select(); document.execCommand("copy"); i.remove(); ok(); });
    return;
  } else if ((el = q("[data-pop]"))) {
    const pop = $("#pop"), open = el.getAttribute("aria-expanded") === "true"; closePop();
    if (!open) { pop.innerHTML = POPS[el.dataset.pop](); pop.classList.add("on"); el.setAttribute("aria-expanded", "true"); }
    return;
  } else if (q("#reset")) resetDesk();
  else if (q("#close")) closeDrawer();
  if (!q("#dock")) closePop(); else if (q(".pop a")) closePop();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePop(); });

/* ---- 2. Viewfinder cursor, preview frame, magnetic pull, scroll velocity ---- */
let mx = innerWidth / 2, my = innerHeight / 2, lastmx = mx, moved = false, hov = null, lastY = scrollY, sv = 0, px = mx, py = my, tilt = 0;
const V = { x: mx, y: my, w: 46, h: 46 }, vf = $("#vf"), prev = $("#prev"), lbl = $("#vfl");
document.addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; moved = true; });
document.addEventListener("mouseover", (e) => {
  hov = fine ? e.target.closest("[data-cursor]") : null;
  lbl.textContent = hov ? hov.dataset.cursor : ""; vf.classList.toggle("lock", !!(hov && hov.dataset.lock !== undefined));
  const row = e.target.closest(".row");
  if (row && fine) { const p = PORTFOLIO_PROJECTS.find((x) => x.id === row.dataset.id), f = $(".ph", prev); f.classList.remove("missing"); f.dataset.path = p.cover; $("img", f).src = p.cover; prev.classList.add("on"); }
  else prev.classList.remove("on");
});
function tick() {
  /* viewfinder */
  let tx = mx, ty = my, tw = 46, th = 46;
  if (hov) {
    if (hov.dataset.lock !== undefined) { const r = hov.getBoundingClientRect(); tx = r.left + r.width / 2; ty = r.top + r.height / 2; tw = r.width + 14; th = r.height + 14; }
    else if (hov.classList.contains("row")) { tw = 280; th = 200; } else { tw = th = 90; }
  }
  V.x += (tx - V.x) * 0.22; V.y += (ty - V.y) * 0.22; V.w += (tw - V.w) * 0.2; V.h += (th - V.h) * 0.2;
  vf.style.width = V.w + "px"; vf.style.height = V.h + "px"; vf.style.transform = `translate(${V.x - V.w / 2}px,${V.y - V.h / 2}px)`;
  /* floating, tilted preview */
  px += (mx - px) * 0.15; py += (my - py) * 0.15; tilt += (clamp((mx - lastmx) * 0.6, -14, 14) - tilt) * 0.2; lastmx = mx;
  prev.style.transform = `translate(${px - prev.offsetWidth / 2}px,${py - prev.offsetHeight / 2}px) rotate(${tilt}deg)`;
  /* magnetic pull */
  if (moved && fine) { moved = false; $$(".mag").forEach((el) => { const r = el.getBoundingClientRect(), dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height / 2); el.style.transform = Math.hypot(dx, dy) < Math.max(r.width, r.height) / 2 + 70 ? `translate(${dx * 0.28}px,${dy * 0.28}px)` : ""; }); }
  /* scroll velocity -> kinetic type */
  const y = scrollY; sv += ((y - lastY) - sv) * 0.12; lastY = y;
  if (!calm) { root.style.setProperty("--skew", clamp(-sv * 0.35, -12, 12)); root.style.setProperty("--drift", clamp(sv * 2.5, -70, 70)); }
  stepDesk(); requestAnimationFrame(tick);
}

/* ---- Boot ---- */
if (fine) root.classList.add("cx");
$("#yr").textContent = new Date().getFullYear();
buildDesk(); renderLab(); renderIndex(); tick(); preload();
if (location.hash.length > 1 && PORTFOLIO_PROJECTS.some((p) => p.id === location.hash.slice(1))) setTimeout(() => openProject(location.hash.slice(1)), calm ? 0 : 3200);
