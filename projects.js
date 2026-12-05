/* ============================================================
   HOW TO EDIT YOUR PORTFOLIO (30 seconds each)

   ADD A PROJECT: copy the TEMPLATE block at the bottom of the array,
   paste it above the template, remove the comment marks, give it a unique
   `id`. If you want it in the vibe-based ordering, add its id to the lists
   in MOODS below (unlisted projects appear after listed ones).

   REAL PHOTOS: save images in /assets and match the path in `cover` / `images`
   (e.g. assets/lamarzocco-cover.jpg). Missing files show a styled placeholder.

   VIDEO: set `video` to a normal YouTube or Vimeo link. Use "" for none.
   GITHUB: set `github` to your live link to show a "View Live Project" button.
   METRICS: `metrics: [{ k: "label", v: "verified value" }]`. Only real numbers.

   CATEGORIES: "brand" | "luxury" | "video" | "tech"
   ============================================================ */

const FILTERS = [
  { key: "all", label: "All" },
  { key: "brand", label: "Brand Communications" },
  { key: "luxury", label: "Luxury & Automotive" },
  { key: "video", label: "Video & Visuals" },
  { key: "tech", label: "Tech & GitHub Builds" }
];

/* "Pick your vibe": accent colour comes from styles.css (data-mood).
   Here you set the tagline and the recommended case-study order. */
const MOODS = {
  luxury:     { label: "Editorial Luxury",    tagline: "Heritage brands deserve slow, beautiful storytelling: campaigns, hospitality and editorial work with a quiet, confident voice.", order: ["la-marzocco", "luxury-spec", "mwithablog", "ecodolomitesgt", "production-reel"] },
  motorsport: { label: "Automotive Motorsport", tagline: "Fast-moving, multi-stakeholder communication: international competitors, race officials, sponsors and live coverage under pressure.", order: ["ecodolomitesgt", "luxury-spec", "production-reel", "la-marzocco", "mwithablog"] },
  night:      { label: "Late-Night Creative", tagline: "Sound, edits, prototypes and behavioral hooks: the experimental side, built after hours in Premiere Pro, CapCut and code.", order: ["production-reel", "mwithablog", "luxury-spec", "ecodolomitesgt", "la-marzocco"] }
};

const PORTFOLIO_PROJECTS = [
  {
    id: "la-marzocco", title: "La Marzocco", place: "Florence", categories: ["brand"], year: "2025",
    hook: "Supporting an iconic Italian espresso brand with hospitality storytelling and reporting teams could read at a glance.",
    cover: "assets/lamarzocco-cover.jpg", images: ["assets/lamarzocco-1.jpg", "assets/lamarzocco-2.jpg"], video: "", github: "",
    brief: "La Marzocco is an iconic Italian luxury espresso brand. The role sat between brand communications and hospitality: how the brand is presented to guests and how campaign activity is tracked.",
    approach: "Treat heritage as a living asset. Keep campaign messages and hospitality presentation consistent with the brand's craft-led identity, and make reporting simple enough for a team to keep using.",
    execution: "Campaign execution, hospitality brand presentation, and Excel reporting systems that improved team visibility.",
    metrics: [{ k: "Reporting", v: "[Add verified result]" }, { k: "Campaigns", v: "[Add number]" }],
    outcome: "Clearer team visibility into campaign performance and a more consistent brand presentation.",
    tags: ["Brand Communications", "Hospitality", "Excel Reporting"]
  },
  {
    id: "ecodolomitesgt", title: "ECOdolomitesGT", place: "Trento · FIA Electric Mobility Rally", categories: ["brand", "luxury"], year: "2026",
    hook: "One FIA-sanctioned electric rally, many audiences, one clear line of communication.",
    cover: "assets/ecodolomites-cover.jpg", images: ["assets/ecodolomites-1.jpg", "assets/ecodolomites-2.jpg"], video: "", github: "",
    brief: "ECOdolomitesGT is an FIA-sanctioned electric vehicle regularity rally. Communications had to serve international competitors, officials and organizers at once.",
    approach: "Give every stakeholder group the right information in the right tone, and treat sponsor research as part of the communications plan.",
    execution: "Event communications and competitor relations, multi-stakeholder messaging, sponsor research and live social updates.",
    metrics: [{ k: "Competitors supported", v: "[Add number]" }, { k: "Social reach", v: "[Add number]" }],
    outcome: "Clear, timely communication across an international field during the event.",
    tags: ["Event Communications", "Competitor Relations", "Electric Mobility"]
  },
  {
    id: "luxury-spec", title: "Luxury Automotive & Lifestyle Spec Campaign", place: "Concept", categories: ["luxury", "video"], year: "2026",
    hook: "Italian automotive heritage, sensory sound design and a psychology hook, in 9:16 and widescreen.",
    cover: "assets/spec-campaign-cover.jpg", images: ["assets/spec-moodboard.jpg", "assets/spec-storyboard.jpg"], video: "", github: "",
    brief: "An independent, speculative concept (not a client commission) showing how a luxury automotive brand could tell one story across vertical and widescreen formats.",
    approach: "Start with the human hook, then layer heritage aesthetics and sensory sound design so the film is felt before it is understood.",
    execution: "Visual direction, mood board and a commercial concept in 9:16 and widescreen.",
    metrics: [{ k: "Formats", v: "9:16 + 16:9" }, { k: "Deliverables", v: "Mood board, concept" }],
    outcome: "A complete concept package ready to pitch.",
    tags: ["Visual Direction", "Mood Board", "Sound Design"]
  },
  {
    id: "mwithablog", title: "mwithablog", place: "Instagram & LinkedIn", categories: ["brand"], year: "Ongoing",
    hook: "Personal finance in plain English, shaped by behavioral hooks and audience feedback.",
    cover: "assets/mwithablog-cover.jpg", images: ["assets/mwithablog-1.jpg", "assets/mwithablog-2.jpg"], video: "", github: "",
    brief: "A content page that makes personal finance readable for people who find the subject intimidating.",
    approach: "Lead with behavioral psychology hooks, explain in plain English, and let engagement decide what to repeat.",
    execution: "Content positioning, weekly essays and engagement-driven iteration.",
    metrics: [{ k: "Followers", v: "[Add verified]" }, { k: "Engagement", v: "[Add verified]" }],
    outcome: "A consistent editorial voice and an iteration habit driven by audience response.",
    tags: ["Content Positioning", "Behavioral Growth", "Editorial"]
  },
  {
    id: "production-reel", title: "Video Shooting, Editing & Interactive GitHub Builds", place: "Production reel & web prototypes", categories: ["video", "tech"], year: "2025–2026",
    hook: "From location shoot to finished edit to a working prototype on GitHub.",
    cover: "assets/production-cover.jpg", images: ["assets/production-1.jpg", "assets/production-2.jpg"],
    video: "",   // paste a YouTube or Vimeo link
    github: "",  // e.g. "https://yourname.github.io/project"
    brief: "A showcase of the full production chain, from capture to delivery, plus the web tools built to present it.",
    approach: "Own the whole chain so the idea stays intact from first frame to final export.",
    execution: "Location shooting, Premiere Pro and CapCut editing, Photoshop and Canva visual systems, and interactive web tools hosted on GitHub.",
    metrics: [{ k: "Reel", v: "[Add link]" }, { k: "Live builds", v: "[Add number]" }],
    outcome: "A working production reel and live prototypes.",
    tags: ["Premiere Pro", "CapCut", "Photoshop", "Canva", "GitHub"]
  }

  /* ---------------- TEMPLATE: copy, paste above, remove the comment marks ----------------
  ,{
    id: "unique-slug", title: "Project Name", place: "City or Format",
    categories: ["brand"], year: "2026", hook: "One-line strategic hook.",
    cover: "assets/your-cover.jpg", images: ["assets/your-1.jpg"],
    video: "", github: "",
    brief: "Context.", approach: "Strategy.", execution: "What you made and did.",
    metrics: [{ k: "Metric", v: "Verified value" }],
    outcome: "The result.", tags: ["Tag"]
  }
  ---------------------------------------------------------------------------------------- */
];

/* Brand Hook & Positioning Decoder: edit freely. Illustrative copy, not client work. */
const DECODER = {
  scenarios: ["Italian Espresso Heritage", "Electric Rally Launch", "Plain-English Finance"],
  cards: ["The Luxury Hook", "The Behavioral Nudge", "The Visual Frame"],
  data: [
    [ // Italian Espresso Heritage
      { b: "Premium espresso machines made with passion and tradition.", a: "Open with the workshop, not the product: the hands, the metal, the first pull. Heritage becomes proof instead of an adjective." },
      { b: "Buy now for the best coffee experience.", a: "Invite people to watch a machine at work in a real café. The call to action is a visit, and the experience does the persuading." },
      { b: "Product shots on a white background.", a: "Warm, low-light frames of steam, brass and counters, composed like a magazine spread." }
    ],
    [ // Electric Rally Launch
      { b: "Join the future of mobility at our electric rally!", a: "Lead with the paradox: silent cars, loud competition. Efficiency becomes the sport." },
      { b: "Register now, limited spots.", a: "Show named international teams already on the entry list, so joining feels like taking a seat, not filling a form." },
      { b: "Generic car photos with a logo.", a: "One car per frame on mountain roads at dawn, with timing details set in monospace." }
    ],
    [ // Plain-English Finance
      { b: "Learn to manage your money better.", a: "Name the exact moment: the payday that disappears by the 12th. Recognition earns attention." },
      { b: "Save more, spend less.", a: "One tiny action per post, small enough to finish before the reel ends." },
      { b: "Charts and stock photos of coins.", a: "One idea per frame, big plain words, a single accent colour." }
    ]
  ]
};

/* ============================================================
   ENGINE — you should not need to edit below this line
   ============================================================ */
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const catLabel = (k) => (FILTERS.find((f) => f.key === k) || {}).label || k;
let activeFilter = "all", mood = "luxury", scenario = 0;

document.addEventListener("error", (e) => {           // missing image -> placeholder
  if (e.target.tagName === "IMG") { const p = e.target.closest(".ph"); if (p) p.classList.add("missing"); }
}, true);

const photo = (src, alt, cls = "") => `<figure class="ph ${cls}" data-path="${esc(src)}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></figure>`;

function embedUrl(url) {
  if (!url) return "";
  let m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{11})/);
  if (m) return `https://www.youtube.com/embed/${m[1]}`;
  m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return m ? `https://player.vimeo.com/video/${m[1]}` : "";
}

/* ---- Vibe switcher ---- */
function renderVibe() {
  $("#vibe").innerHTML = Object.entries(MOODS).map(([k, m]) =>
    `<button role="radio" data-mood="${k}" aria-checked="${k === mood}">${esc(m.label)}</button>`).join("");
  $("#tagline").textContent = MOODS[mood].tagline;
  document.documentElement.dataset.mood = mood;
}

/* ---- Portfolio grid ---- */
function renderFilters() {
  $("#filters").innerHTML = FILTERS.map((f) => `<button role="tab" data-key="${f.key}" aria-selected="${f.key === activeFilter}">${esc(f.label)}</button>`).join("");
}
function renderGrid() {
  const order = MOODS[mood].order;
  const rank = (p) => { const i = order.indexOf(p.id); return i < 0 ? 99 : i; };
  const list = PORTFOLIO_PROJECTS.filter((p) => activeFilter === "all" || p.categories.includes(activeFilter)).sort((a, b) => rank(a) - rank(b));
  $("#count").textContent = `${list.length} ${list.length === 1 ? "project" : "projects"} · ordered for ${MOODS[mood].label}`;
  $("#grid").innerHTML = list.map((p) => `
    <button class="card" data-id="${esc(p.id)}" aria-label="Open case study: ${esc(p.title)}">
      ${photo(p.cover, p.title)}
      <div class="card-body">
        <div class="card-meta mono"><span class="badge">${esc(catLabel(p.categories[0]))}</span><span>${esc(p.year)}</span></div>
        <h3>${esc(p.title)}</h3><p class="hook">${esc(p.hook)}</p>
      </div></button>`).join("");
}

/* ---- Case study modal ---- */
function openProject(id) {
  const p = PORTFOLIO_PROJECTS.find((x) => x.id === id); if (!p) return;
  const v = embedUrl(p.video);
  $("#modal-body").innerHTML = `<article class="cs">
    <p class="mono tag">${esc(p.categories.map(catLabel).join(" / "))} | ${esc(p.year)} | ${esc(p.place)}</p>
    <h2>${esc(p.title)}</h2><p class="lede">${esc(p.hook)}</p>${photo(p.cover, p.title, "cover")}
    <section class="cs-block"><h4>The Brief / Context</h4><div><p>${esc(p.brief)}</p></div></section>
    <section class="cs-block"><h4>Strategic Approach</h4><div><p>${esc(p.approach)}</p></div></section>
    <section class="cs-block"><h4>Execution &amp; Visuals</h4><div><p>${esc(p.execution)}</p>
      ${p.images.length ? `<div class="shots">${p.images.map((s, i) => photo(s, `${p.title} visual ${i + 1}`)).join("")}</div>` : ""}
      ${v ? `<div class="video"><iframe src="${v}" title="${esc(p.title)} video" allowfullscreen loading="lazy"></iframe></div>` : ""}
      ${p.github ? `<a class="btn primary" href="${esc(p.github)}" target="_blank" rel="noopener">View Live Project</a>` : ""}</div></section>
    <section class="cs-block"><h4>Strategic Metrics</h4><div>
      <div class="metrics">${p.metrics.map((m) => `<div><b>${esc(m.v)}</b><span class="mono muted">${esc(m.k)}</span></div>`).join("")}</div>
      <p>${esc(p.outcome)}</p><div class="chips">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div></div></section></article>`;
  $("#modal").showModal(); $("#modal").scrollTop = 0; $("#cursor").classList.remove("on");
  history.replaceState(null, "", "#" + id);
}
const closeModal = () => { $("#modal").close(); history.replaceState(null, "", location.pathname); };

/* ---- Decoder ---- */
function renderDecoder() {
  $("#scenarios").innerHTML = DECODER.scenarios.map((s, i) => `<button role="tab" data-sc="${i}" aria-selected="${i === scenario}">${esc(s)}</button>`).join("");
  $("#dec").innerHTML = DECODER.cards.map((c, i) => { const d = DECODER.data[scenario][i]; return `
    <button class="fc" aria-pressed="false" aria-label="Reveal: ${esc(c)}"><div>
      <span class="face"><b>${esc(c.toUpperCase())}</b><p class="muted">Scenario: ${esc(DECODER.scenarios[scenario])}</p><span class="big">Tap to see the strategic angle</span></span>
      <span class="face back"><b>BEFORE · GENERIC COPY</b><p class="strike">${esc(d.b)}</p><b class="a">AFTER · MUSKAN'S ANGLE</b><p>${esc(d.a)}</p></span>
    </div></button>`; }).join("");
}

function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 1800); }

/* ---- Clicks ---- */
document.addEventListener("click", (e) => {
  const t = e.target, q = (s) => t.closest(s);
  let el;
  if ((el = q("#vibe button"))) { mood = el.dataset.mood; renderVibe(); renderGrid(); }
  else if ((el = q("#filters button"))) { activeFilter = el.dataset.key; renderFilters(); renderGrid(); }
  else if ((el = q("#scenarios button"))) { scenario = +el.dataset.sc; renderDecoder(); }
  else if ((el = q(".fc"))) { el.classList.toggle("flip"); el.setAttribute("aria-pressed", el.classList.contains("flip")); }
  else if ((el = q(".card"))) openProject(el.dataset.id);
  else if ((el = q("[data-copy]"))) {
    const a = el.dataset.copy, done = () => toast("Copied! ✨");
    (navigator.clipboard ? navigator.clipboard.writeText(a) : Promise.reject()).then(done).catch(() => {
      const i = document.createElement("textarea"); i.value = a; document.body.append(i); i.select(); document.execCommand("copy"); i.remove(); done(); });
  } else if (q("#close") || t === $("#modal")) closeModal();
});
$("#modal").addEventListener("cancel", () => history.replaceState(null, "", location.pathname));

/* ---- Magnetic cursor badge over cards ---- */
const cur = $("#cursor"); let cx = 0, cy = 0, tx = 0, ty = 0;
if (matchMedia("(pointer:fine)").matches) {
  document.addEventListener("mousemove", (e) => { tx = e.clientX + 14; ty = e.clientY + 14; });
  document.addEventListener("mouseover", (e) => cur.classList.toggle("on", !!e.target.closest(".card")));
  document.addEventListener("mouseleave", () => cur.classList.remove("on"));
  (function loop() { cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
}

/* ---- Journal strip: drag to scroll, hover to tilt ---- */
const strip = $("#strip"); let down = false, sx = 0, sl = 0;
strip.addEventListener("pointerdown", (e) => { down = true; sx = e.clientX; sl = strip.scrollLeft; strip.classList.add("drag"); });
addEventListener("pointerup", () => { down = false; strip.classList.remove("drag"); });
strip.addEventListener("pointermove", (e) => { if (down) strip.scrollLeft = sl - (e.clientX - sx); });
strip.addEventListener("mousemove", (e) => {
  const f = e.target.closest(".frame"); if (!f) return;
  const r = f.getBoundingClientRect();
  f.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 12 + "deg");
  f.style.setProperty("--rx", (0.5 - (e.clientY - r.top) / r.height) * 12 + "deg");
});
strip.addEventListener("mouseout", (e) => { const f = e.target.closest(".frame"); if (f) { f.style.setProperty("--rx", "0deg"); f.style.setProperty("--ry", "0deg"); } });
strip.addEventListener("dragstart", (e) => e.preventDefault());

$("#yr").textContent = new Date().getFullYear();
renderVibe(); renderFilters(); renderGrid(); renderDecoder();
if (location.hash.length > 1) openProject(location.hash.slice(1)); // deep link e.g. /#la-marzocco
