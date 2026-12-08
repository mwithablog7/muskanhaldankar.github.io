/* ============================================================
   HOW TO EDIT YOUR PORTFOLIO (30 seconds each)

   1. SWAP MEDIA: every image, video and poster lives in the ASSETS object
      just below. Replace any URL with a local path such as
      "assets/cars-01.jpg" or "assets/reel-01.mp4". Nothing else to touch.
   2. ADD A PROJECT: copy the TEMPLATE at the bottom of PORTFOLIO_PROJECTS,
      paste it above, remove the comment marks, give it a unique `id`.
      Set `video` to an .mp4 path, a YouTube link or a Vimeo link.
   3. GITHUB: set `github` on a project to show "View Live Project".
   4. MOOD BOARDS: edit MOODS (swatches, art notes). Image URLs stay in ASSETS.
   5. EXPERIENCE: edit EXP at the bottom of this settings area.

   NOTE: the sample photos are Unsplash stock and the sample videos are
   public Google test clips. They are placeholders, not your work.
   ============================================================ */

const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
const VID = (f) => `https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/${f}`;

const ASSETS = {
  /* MOOD BOARD IMAGES (5-6 per board, same order as the notes in MOODS) */
  boards: {
    cars:    [U("1503376780353-7e6692767b70"), U("1583121274602-3e2820c69888"), U("1494976388531-d1058494cdd8"), U("1492144534655-ae79c964c9d7"), U("1552519507-da3b142c6e3d"), U("1544636331-e26879cd4d9b")], // SWAP LATER
    fashion: [U("1469334031218-e382a71b716b"), U("1515886657613-9f3515b0c78f"), U("1509631179647-0177331693ae"), U("1490481651871-ab68de25d43d"), U("1445205170230-053b83016050")],                                   // SWAP LATER
    luxury:  [U("1511920170033-f8396924c348"), U("1447933601403-0c6688de566e"), U("1524592094714-0f0654e20314"), U("1600585154340-be6161a56a0c"), U("1442512595331-e89e73853f31")],                                   // SWAP LATER
    tech:    [U("1518770660439-4636190af475"), U("1511707171634-5f897ff02aa9"), U("1550745165-9bc0b252726f"), U("1498050108023-c5249f4df085"), U("1487058792275-0ad4aaf24ca7")]                                    // SWAP LATER
  },
  /* PROJECT COVERS */
  covers: {
    nothing:  U("1511707171634-5f897ff02aa9"),  // SWAP LATER: assets/nothing-cover.jpg
    ferrari:  U("1583121274602-3e2820c69888"),  // SWAP LATER: assets/ferrari-cover.jpg
    eco:      U("1494976388531-d1058494cdd8"),  // SWAP LATER: assets/ecodolomites-cover.jpg
    marzocco: U("1511920170033-f8396924c348")   // SWAP LATER: assets/marzocco-cover.jpg
  },
  /* VIDEO POSTERS (thumbnail shown before play) */
  posters: {
    reel1:  U("1550745165-9bc0b252726f"),  // SWAP LATER: assets/reel-01-poster.jpg
    reel2:  U("1492144534655-ae79c964c9d7"),  // SWAP LATER: assets/reel-02-poster.jpg
    reel3:  U("1495474472287-4d71bcdd2085"),  // SWAP LATER: assets/reel-03-poster.jpg
    motion: U("1526374965328-7f61d4dc18c5")   // SWAP LATER: assets/motion-poster.jpg
  },
  /* VIDEOS (sample clips: replace with your CapCut exports) */
  videos: {
    reel1:  VID("ForBiggerBlazes.mp4"),      // SWAP LATER: assets/reel-01-nothing.mp4
    reel2:  VID("VolkswagenGTIReview.mp4"),  // SWAP LATER: assets/reel-02-automotive.mp4
    reel3:  VID("ForBiggerEscapes.mp4"),     // SWAP LATER: assets/reel-03-coffee.mp4
    motion: VID("ForBiggerJoyrides.mp4")     // SWAP LATER: assets/motion-study.mp4
  },
  /* DESK STILLS */
  stills: [U("1445205170230-053b83016050", 700), U("1600585154340-be6161a56a0c", 700), U("1498050108023-c5249f4df085", 700)], // SWAP LATER: assets/still-1.jpg ...
  cv: "assets/Muskan-Haldankar-CV.pdf"
};

/* PROJECTS: strict order. `facts` are scope notes, not performance numbers. */
const PORTFOLIO_PROJECTS = [
  {
    id: "nothing-phone-3a", title: "Nothing Phone (3a) Campaign", short: "Nothing Phone (3a)", kind: "Brand Signals", place: "Independent research", categories: ["Tech"], year: "Independent",
    hook: "How a brand built on transparency and the Glyph interface could say \"technology should feel different\" in a campaign.",
    cover: ASSETS.covers.nothing, images: [ASSETS.boards.tech[0], ASSETS.boards.tech[2]], video: "", poster: "", github: "",
    brief: "Brand Signals is my independent, speculative research and creative direction series. This one looks at Nothing Phone (3a). It is analysis only: it is not commissioned by or affiliated with Nothing, and it uses no performance data.",
    approach: "Read the brand's own signals (transparent hardware, Glyph lights, a plain visual grid, the line \"Technology should feel different\") and test where a campaign could reinforce or stretch them.",
    execution: "Positioning notes, a visual direction board and campaign concept sketches. No results are claimed.",
    facts: [{ k: "Type", v: "Speculative" }, { k: "Data used", v: "None" }],
    tags: ["Brand Positioning", "Campaign Concept", "Tech"]
  },
  {
    id: "ferrari-analysis", title: "Ferrari Analysis", short: "Ferrari Analysis", kind: "Brand Signals", place: "Independent research", categories: ["Cars"], year: "Independent",
    hook: "A study of how heritage, scarcity and restraint hold up a luxury brand's positioning.",
    cover: ASSETS.covers.ferrari, images: [ASSETS.boards.cars[1], ASSETS.boards.cars[0]], video: "", poster: "", github: "",
    brief: "A second Brand Signals study, analytical and independent. It looks at how Ferrari builds desirability through heritage and scarcity. Not affiliated with Ferrari, and no invented data.",
    approach: "Separate what the brand says from what it withholds, then compare the signals across product, racing heritage and communication tone.",
    execution: "A written positioning analysis supported by a visual reference board.",
    facts: [{ k: "Type", v: "Analysis" }, { k: "Data used", v: "None" }],
    tags: ["Heritage", "Scarcity", "Brand Positioning"]
  },
  {
    id: "ecodolomitesgt-2026", title: "ECOdolomitesGT 2026 Case Study", short: "ECOdolomitesGT 2026", kind: "Case study", place: "Primiero San Martino di Castrozza", categories: ["Cars"], year: "2026",
    hook: "An FIA-sanctioned electric regularity rally, seen from marketing support and competitor relations.",
    cover: ASSETS.covers.eco, images: [ASSETS.boards.cars[2], ASSETS.boards.cars[5]], video: "", poster: "", github: "",
    brief: "ECOdolomitesGT 2026 is an FIA-sanctioned regularity rally for electric vehicles, run 16–18 October 2026 in Primiero San Martino di Castrozza with ACI Sport.",
    approach: "Support the event on two fronts: marketing and events support for Automobile Club Trento, and day-to-day contact with competitors as Competitor Relations Officer. I am not an FIA employee.",
    execution: "Marketing and events support, competitor communications, and sponsor and partner research for the event.",
    facts: [{ k: "Dates", v: "16–18 Oct 2026" }, { k: "Role", v: "Intern + Competitor Relations" }],
    tags: ["Events", "Competitor Relations", "E-Mobility"]
  },
  {
    id: "la-marzocco-campaign", title: "La Marzocco Campaign", short: "La Marzocco Campaign", kind: "Brand Signals", place: "Independent concept", categories: ["Luxury"], year: "Independent",
    hook: "Italian craft and lifestyle positioning, told through the objects and rituals around the machine.",
    cover: ASSETS.covers.marzocco, images: [ASSETS.boards.luxury[0], ASSETS.boards.luxury[1]], video: "", poster: "", github: "",
    brief: "A speculative Brand Signals concept on Italian craft and lifestyle positioning. It is independent and separate from my internship at La Marzocco. No data is used.",
    approach: "Treat craft as the message: steam, metal, hands and routine, rather than product specifications.",
    execution: "Positioning notes, a tactile visual direction board and campaign concept sketches.",
    facts: [{ k: "Type", v: "Speculative" }, { k: "Data used", v: "None" }],
    tags: ["Craft", "Lifestyle Positioning", "Hospitality"]
  },
  {
    id: "reel-01-nothing", title: "Reel 01: Nothing Phone (3a)", short: "Reel 01 Nothing", kind: "Speculative CapCut reel", place: "Tech / Industrial Design", categories: ["Tech"], year: "Independent",
    hook: "A short speculative edit about industrial design: light, transparency and a clean grid.",
    cover: ASSETS.posters.reel1, images: [], video: ASSETS.videos.reel1, poster: ASSETS.posters.reel1, github: "",
    brief: "Speculative reel edited in CapCut. Independent, not affiliated with the brand.",
    approach: "Let the product's design language set the rhythm of the cuts.",
    execution: "Sample footage plays here until you swap in your own export (see ASSETS.videos.reel1).",
    facts: [{ k: "Tool", v: "CapCut" }, { k: "Pillar", v: "Tech" }], tags: ["CapCut", "Industrial Design"]
  },
  {
    id: "reel-02-automotive", title: "Reel 02: Automotive / E-Mobility Event", short: "Reel 02 Automotive", kind: "Speculative CapCut reel", place: "Cars / Rally Pacing", categories: ["Cars"], year: "Independent",
    hook: "A rally-paced edit: build tension, then release it on the road.",
    cover: ASSETS.posters.reel2, images: [], video: ASSETS.videos.reel2, poster: ASSETS.posters.reel2, github: "",
    brief: "Speculative reel for an automotive or e-mobility event, edited in CapCut.",
    approach: "Pace the cuts like a stage: slow build, fast sections, one clean finish.",
    execution: "Sample footage plays here until you swap in your own export (see ASSETS.videos.reel2).",
    facts: [{ k: "Tool", v: "CapCut" }, { k: "Pillar", v: "Cars" }], tags: ["CapCut", "Pacing"]
  },
  {
    id: "reel-03-coffee", title: "Reel 03: Premium Coffee / Lifestyle Brand", short: "Reel 03 Coffee", kind: "Speculative CapCut reel", place: "Luxury / Tactile Foley", categories: ["Luxury"], year: "Independent",
    hook: "Close-ups and foley: the sound of the ritual does the selling.",
    cover: ASSETS.posters.reel3, images: [], video: ASSETS.videos.reel3, poster: ASSETS.posters.reel3, github: "",
    brief: "Speculative reel for a premium coffee or lifestyle brand, edited in CapCut.",
    approach: "Lead with texture and sound, keep the product in context.",
    execution: "Sample footage plays here until you swap in your own export (see ASSETS.videos.reel3).",
    facts: [{ k: "Tool", v: "CapCut" }, { k: "Pillar", v: "Luxury" }], tags: ["CapCut", "Foley", "Sound"]
  },
  {
    id: "motion-showcase", title: "Anonymous Motion Showcase", short: "Motion Showcase", kind: "Motion study", place: "Visual-only study", categories: ["Tech"], year: "Independent",
    hook: "An unbranded, visual-only motion study from an anonymous AI-assisted channel.",
    cover: ASSETS.posters.motion, images: [], video: ASSETS.videos.motion, poster: ASSETS.posters.motion, github: "",
    brief: "A motion study shown on its own merits. The channel's name, URL, logo and analytics are deliberately left out.",
    approach: "Judge the pacing and composition, not the channel behind it.",
    execution: "Sample footage plays here until you swap in your own clip (see ASSETS.videos.motion).",
    facts: [{ k: "Credit", v: "Anonymous" }, { k: "Shown", v: "Visuals only" }], tags: ["Motion", "AI-assisted"]
  }

  /* ---------------- TEMPLATE: copy, paste above, remove the comment marks ----------------
  ,{
    id: "unique-slug", title: "Project Name", short: "Short Name", kind: "Case study", place: "City or Format",
    categories: ["Cars"], year: "2026", hook: "One-line hook.",
    cover: "assets/your-cover.jpg", images: ["assets/your-1.jpg"], video: "", poster: "", github: "",
    brief: "Context.", approach: "What I did and why.", execution: "What I made.",
    facts: [{ k: "Label", v: "Value" }], tags: ["Tag"]
  }
  ---------------------------------------------------------------------------------------- */
];

/* MOOD BOARD STUDIO. swatch = [hex, name]; notes line up with ASSETS.boards */
const MOODS = [
  { key: "cars", n: "01", title: "Cars", sub: "Automotive & E-Mobility", sw: [["#0D0E11", "Obsidian"], ["#7A1C1C", "Rosso / Oxblood"], ["#B8BCC2", "Brushed Alloy"], ["#D4AF37", "Champagne Gold"]],
    notes: ["Shoot grand touring silhouettes low and long, so the line of the car carries the frame.", "Let one red surface be the only saturated colour in a dark scene.", "Keep the horizon tight; switchbacks and tarmac texture do the storytelling.", "Use carbon weave and cockpit detail as texture, never as the hero.", "Hold telemetry and dials in focus with the rest falling away.", "Frame the car small against the Alpine landscape to show the rally scale."] },
  { key: "fashion", n: "02", title: "Fashion", sub: "Editorial Tailoring & Silhouette", sw: [["#1A1715", "Espresso"], ["#F4F1EA", "Warm Chalk"], ["#8C7A6B", "Taupe"], ["#111111", "Ink"]],
    notes: ["Let the structured trench coat define the shape of the whole frame.", "Light in monochrome and let shadow cut the silhouette.", "Shoot Milanese street tailoring in motion, mid-stride, not posed.", "Treat architectural accessories as sculpture: one object, plenty of space.", "Keep the palette to chalk, taupe and ink so the cut reads first."] },
  { key: "luxury", n: "03", title: "Luxury", sub: "Heritage Craft & Tactile Objects", sw: [["#2B1B17", "Roast"], ["#C87D55", "Copper"], ["#EAE3D5", "Travertine"], ["#D4AF37", "Gold"]],
    notes: ["Show crema and chrome up close; the ritual is the product.", "Put hand-worked materials in raking light so every stitch shows.", "Let brass pick up the warm highlight and stay slightly out of focus.", "Use travertine as a calm, pale ground for darker objects.", "Prefer one object, one surface, one shadow per frame."] },
  { key: "tech", n: "04", title: "Tech", sub: "Industrial Minimalism & Consumer Hardware", sw: [["#0B0C0E", "Matte Black"], ["#E5E7EB", "Frosted Glass"], ["#FF2A2A", "Signal Red"], ["#9CA3AF", "Titanium"]],
    notes: ["Show transparent casings with the internals as the pattern.", "Let a single glyph-style light be the focal point in the dark.", "Photograph matte anodized aluminium with soft, wide light.", "Set type on a strict grid and leave empty space around it.", "Keep red as a rare signal colour, never a background."] }
];

/* EXPERIENCE & EDUCATION */
const EXP = [
  { when: "Jul–Oct 2026", role: "Marketing & Events Support Intern, and Competitor Relations Officer", org: "Automobile Club Trento · ECOdolomitesGT 2026" },
  { when: "May–Aug 2025", role: "Marketing & Hospitality Intern", org: "La Marzocco, Florence" },
  { when: "Dec 2021–Feb 2022", role: "Digital Marketing Intern", org: "Cadence Academy of Design" },
  { when: "Jun–Jul 2021", role: "Virtual Event Organising Intern", org: "Ifortis Corporate IT" },
  { when: "Since Sep 2024", role: "BSc Business Administration (Marketing)", org: "European School of Economics, Florence" }
];

/* Draggable desk objects. type: pass | still | stub | sticker */
const DESK = [
  { type: "pass", x: 5, y: 8, r: -7 },
  { type: "still", src: ASSETS.stills[0], cap: "SAMPLE 01", x: 27, y: 6, r: 5 },
  { type: "still", src: ASSETS.stills[1], cap: "SAMPLE 02", x: 43, y: 30, r: -4 },
  { type: "still", src: ASSETS.stills[2], cap: "SAMPLE 03", x: 63, y: 8, r: 7 },
  { type: "stub", x: 8, y: 62, r: -3 },
  { type: "sticker", text: "Cars", c: "rosso", x: 40, y: 74, r: 6 },
  { type: "sticker", text: "Fashion", c: "gold", x: 55, y: 60, r: -5 },
  { type: "sticker", text: "Luxury", c: "gold", x: 68, y: 78, r: 4 },
  { type: "sticker", text: "Tech", c: "teal", x: 80, y: 56, r: -7 }
];

/* Hook Lab scenarios (illustrative rewrites, not client copy) */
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
const photo = (src, alt, cls = "", label = "") => `<figure class="ph ${cls}" data-path="${esc(label || alt)}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></figure>`;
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
function videoHtml(p) {
  if (!p.video) return "";
  if (/\.(mp4|webm)(\?|$)/i.test(p.video)) return `<div class="video"><video controls playsinline preload="metadata" poster="${esc(p.poster || "")}" src="${esc(p.video)}"></video></div>`;
  const v = embedUrl(p.video);
  return v ? `<div class="video"><iframe src="${v}" title="${esc(p.title)} video" allowfullscreen loading="lazy"></iframe></div>` : "";
}
function openProject(id) {
  const p = PORTFOLIO_PROJECTS.find((x) => x.id === id); if (!p) return;
  const w = p.title.split(" ");
  $("#lb-body").innerHTML = `
    <div class="lb-hero">${photo(p.cover, p.title, "", p.title)}<div><p class="mono">${esc(p.kind)} · ${esc(p.categories.join(" / "))} · ${esc(p.year)} · ${esc(p.place)}</p>
      <h2><b>${esc(w[0])}</b>${w.length > 1 ? " <i>" + esc(w.slice(1).join(" ")) + "</i>" : ""}</h2></div></div>
    <div class="lb-cols">
      <section><h4>The Brief / Context</h4><p>${esc(p.brief)}</p></section>
      <section><h4>Approach</h4><p>${esc(p.approach)}</p></section>
      <section class="wide"><h4>Execution &amp; Visuals</h4><p>${esc(p.execution)}</p>
        ${videoHtml(p)}
        ${p.images.length ? `<div class="gal">${p.images.map((s, i) => photo(s, `${p.title} visual ${i + 1}`, "", `${p.short} visual ${i + 1}`)).join("")}</div>` : ""}
        ${p.github ? `<a class="btn primary" href="${esc(p.github)}" target="_blank" rel="noopener">View Live Project</a>` : ""}</section>
      <section class="wide"><h4>At a glance</h4><div class="metrics">${p.facts.map((m) => `<div><b>${esc(m.v)}</b><span class="mono muted">${esc(m.k)}</span></div>`).join("")}</div>
        <div class="chips">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div></section>
    </div>`;
  root.classList.add("drawer-open"); $("#prev").classList.remove("on");
  $("#lb").showModal(); $("#lb").scrollTop = 0; history.replaceState(null, "", "#" + id);
}
function closeDrawer() { $("#lb").close(); }
$("#lb").addEventListener("close", () => { $$("video", $("#lb")).forEach((v) => v.pause()); root.classList.remove("drawer-open"); history.replaceState(null, "", location.pathname); });

/* ---- 3. Desk physics ---- */
const items = []; let zTop = 10;
function buildDesk() {
  const desk = $("#desk");
  DESK.forEach((d) => {
    const e = document.createElement("div");
    e.className = "it " + ({ pass: "pass", still: "pol", stub: "stub", sticker: "stk" }[d.type]);
    e.dataset.cursor = "DRAG"; e.dataset.lock = ""; e.style.left = d.x + "%"; e.style.top = d.y + "%";
    if (d.type === "pass") e.innerHTML = `<div class="holo"></div><p class="mono">ECOdolomitesGT 2026</p><b>Staff</b><i>Competitor Relations</i><p class="mono">Primiero · 16–18 Oct</p>`;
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
  jump: () => [["Top", "#top"], ["The Desk", "#desk-s"], ["Mood Boards", "#mood-s"], ["Hook Lab", "#lab-s"], ["Work", "#work"], ["Experience", "#exp-s"], ["Contact", "#contact"]].map(([t, h]) => `<a class="pb" href="${h}">${t}</a>`).join(""),
  mail: () => `<button class="pb mag" data-copy="${MAILS.jobs}" data-cursor="COPY EMAIL"><small class="mono">ROLES &amp; RECRUITMENT</small>${MAILS.jobs}</button>
    <button class="pb mag" data-copy="${MAILS.brand}" data-cursor="COPY EMAIL"><small class="mono">BRAND &amp; CREATIVE</small>${MAILS.brand}</button>
    <div class="pr"><a class="pb" href="${ASSETS.cv}" download>Download CV</a><a class="pb" href="https://linkedin.com/in/muskanhaldankar" target="_blank" rel="noopener">LinkedIn</a><a class="pb" href="https://github.com/mwithablog7" target="_blank" rel="noopener">GitHub</a></div>`
};
function closePop() { $("#pop").classList.remove("on"); $$("[data-pop]").forEach((b) => b.setAttribute("aria-expanded", "false")); }

/* ---- Clicks ---- */
document.addEventListener("click", (e) => {
  const q = (s) => e.target.closest(s); let el;
  if ((el = q("[data-board]"))) { moodI = +el.dataset.board; renderMood(); }
  else if ((el = q("[data-sw]"))) copyText(el.dataset.sw, "Copied " + el.dataset.sw);
  else if ((el = q(".row"))) openProject(el.dataset.id);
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

/* ---- Mood board studio + experience ---- */
let moodI = 0;
function copyText(a, msg) {
  const ok = () => toast(msg);
  (navigator.clipboard ? navigator.clipboard.writeText(a) : Promise.reject()).then(ok).catch(() => { const i = document.createElement("textarea"); i.value = a; body.append(i); i.select(); document.execCommand("copy"); i.remove(); ok(); });
}
function renderMood() {
  const m = MOODS[moodI], imgs = ASSETS.boards[m.key], s = $("#mood-s");
  s.style.setProperty("--b1", m.sw[0][0]); s.style.setProperty("--b2", m.sw[1][0]);
  $("#moodtabs").innerHTML = MOODS.map((x, i) => `<button role="tab" data-board="${i}" aria-selected="${i === moodI}">${x.n} · ${esc(x.title)}</button>`).join("");
  $("#mood").innerHTML = `<p class="mono mhead">${m.n} · ${esc(m.title.toUpperCase())} <span>${esc(m.sub)}</span></p>
    <div class="mgrid n${imgs.length}">${imgs.map((src, i) => `<button class="mt" data-cursor="ART NOTE"><figure class="ph" data-path="${esc(m.title)} ${String(i + 1).padStart(2, "0")}"><img src="${esc(src)}" alt="${esc(m.title)} mood board image ${i + 1}" loading="lazy"></figure><span class="note">${esc(m.notes[i] || "")}</span></button>`).join("")}</div>
    <div class="sws">${m.sw.map(([h, n]) => `<button class="sw" data-sw="${h}" data-cursor="COPY ${h}"><i style="background:${h}"></i><span>${esc(n)}</span><code class="mono">${h}</code></button>`).join("")}</div>`;
}
function renderExp() {
  $("#exp").innerHTML = EXP.map((x) => `<li><span class="mono muted">${esc(x.when)}</span><span class="r">${esc(x.role)}</span><span class="o">${esc(x.org)}</span></li>`).join("");
}

/* ---- Boot ---- */
if (fine) root.classList.add("cx");
$("#yr").textContent = new Date().getFullYear();
buildDesk(); renderMood(); renderLab(); renderIndex(); renderExp(); tick(); preload();
if (location.hash.length > 1 && PORTFOLIO_PROJECTS.some((p) => p.id === location.hash.slice(1))) setTimeout(() => openProject(location.hash.slice(1)), calm ? 0 : 3200);
