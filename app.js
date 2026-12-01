/* THE MANIFEST — engine. No dependencies; works with JS CDNs absent. */
(function(){
"use strict";
const $ = (s, c) => (c||document).querySelector(s);
const $$ = (s, c) => Array.from((c||document).querySelectorAll(s));
const GO_LABEL = {en:"Go there", es:"Ir allí", ar:"روح هناك"};
const EMAIL = atob("YW1pcmFtaW42MEBnbWFpbC5jb20="); /* decoded at runtime: the address is never displayed or stored as page text */
let lang = "en";

/* ---------- preloader ---------- */
const pre = $("#preloader");
if (sessionStorage.getItem("manifest-seen") || matchMedia("(prefers-reduced-motion: reduce)").matches) { pre.remove(); }
else {
  const words = ["HELLO","HOLA","أهلاً"];
  const wEl = $("#preWord"); let wi = 0;
  const iv = setInterval(()=>{ wi++; if (wi < words.length) wEl.textContent = words[wi]; }, 380);
  setTimeout(()=>{ clearInterval(iv); pre.classList.add("done"); sessionStorage.setItem("manifest-seen","1");
    setTimeout(()=>pre.remove(), 600); }, 1250);
}

/* ---------- language ---------- */
function setLang(l, push){
  if (!I18N[l]) l = "en";
  lang = l;
  const d = I18N[l];
  document.documentElement.lang = l;
  document.documentElement.dir = (l === "ar") ? "rtl" : "ltr";
  document.title = d.doc_title;
  $$("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (d[k] !== undefined) el.textContent = d[k];
  });
  // excerpt follows the UI language (note in the section explains the original)
  const exEl = $("#excerptText"); if (exEl) exEl.textContent = d.excerpt[l];
  const tsEl = $("#teaserText"); if (tsEl) tsEl.textContent = d.teaser[l];
  const ltEl = $("#luceroTitle"); if (ltEl) ltEl.textContent = VIDEOS.lucero.featured.title[l];
  const mtEl = $("#mrlTitle"); if (mtEl) mtEl.textContent = VIDEOS.mrl.featured.title[l];
  $$(".video-facade").forEach(f => {
    const v = f.getAttribute("data-video") === VIDEOS.lucero.featured.id ? VIDEOS.lucero.featured : VIDEOS.mrl.featured;
    f.setAttribute("aria-label", "Play: " + v.title[l]);
  });
  // ticker
  const t = d.ticker.repeat(4);
  $("#tickerTrack").textContent = t + t;
  // roles
  roleIdx = 0; $("#roleRotator").textContent = d.roles[0];
  // lang buttons
  $$(".lang-switch button").forEach(b => b.classList.toggle("on", b.getAttribute("data-lang") === l));
  $$("[data-i18n-ph]").forEach(el => {
    const k = el.getAttribute("data-i18n-ph");
    if (d[k] !== undefined) el.setAttribute("placeholder", d[k]);
  });
  // no stale answers across a language switch: reset panels to their neutral state
  stopSpeak();
  const da = $("#deskAnswer"); if (da) da.innerHTML = '<p class="desk-placeholder">—</p>';
  $$(".desk-q").forEach(x => x.classList.remove("on"));
  const gb = $("#guideBubble"); if (gb) gb.textContent = d.guide_hello;
  const gp = $("#guidePanel"); if (gp) { gp.hidden = true; const gb2 = $("#guideBtn"); if (gb2) gb2.setAttribute("aria-expanded", "false"); }
  buildDesk(currentWorld);
  buildGuide();
  buildFilings(); applyTrack(); calcDm(); calcCb(); paintKennel(); buildEps(); buildAtlas(); buildPup(); initChapters(); loadPack(l);
  paintVoiceBtn();
  localStorage.setItem("manifest-lang", l);
  if (push) {
    const u = new URL(location.href); u.searchParams.set("lang", l);
    history.replaceState(null, "", u);
  }
}
$$(".lang-switch button").forEach(b => b.addEventListener("click", () => setLang(b.getAttribute("data-lang"), true)));

/* ---------- role rotator ---------- */
let roleIdx = 0;
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => {
  const roles = I18N[lang].roles; if (!roles || roles.length < 2) return;
  const el = $("#roleRotator"); if (!el) return;
  el.classList.add("swap");
  setTimeout(() => { roleIdx = (roleIdx + 1) % roles.length; el.textContent = roles[roleIdx]; el.classList.remove("swap"); }, 360);
}, 3400);

/* ---------- Cairo clock ---------- */
const clockFmt = new Intl.DateTimeFormat("en-GB", { timeZone:"Africa/Cairo", hour:"2-digit", minute:"2-digit", second:"2-digit", hour12:false });
const clockFmt2 = new Intl.DateTimeFormat("en-GB", { timeZone:"Africa/Cairo", hour:"2-digit", minute:"2-digit", hour12:false });
function tickClock(){
  try {
    const c1 = $("#cairoClock"), c2 = $("#footClock");
    if (c1) c1.textContent = "CAIRO " + clockFmt.format(new Date());
    if (c2) c2.textContent = "CAIRO " + clockFmt2.format(new Date());
  } catch(e){}
}
tickClock(); setInterval(tickClock, 1000);

/* ---------- scroll progress ---------- */
addEventListener("scroll", () => {
  const h = document.documentElement;
  const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
  $("#progress").style.width = (p * 100) + "%";
}, { passive:true });

/* ---------- reveals ---------- */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .12 });
  $$(".reveal").forEach(el => io.observe(el));
} else { $$(".reveal").forEach(el => el.classList.add("in")); }

/* ---------- index plate preview ---------- */
const preview = $("#platePreview");
const PLATES = { author:"var(--img-plate-author)", operator:"var(--img-plate-operator)", creator:"var(--img-plate-creator)", companion:"var(--img-plate-companion)" };
if (matchMedia("(hover:hover)").matches) {
  $$(".idx-row").forEach(row => {
    row.addEventListener("mouseenter", () => {
      preview.style.backgroundImage = PLATES[row.getAttribute("data-plate")];
      preview.classList.add("show");
    });
    row.addEventListener("mouseleave", () => preview.classList.remove("show"));
    row.addEventListener("mousemove", e => {
      const rtl = document.documentElement.dir === "rtl";
      preview.style.left = (rtl ? Math.max(10, e.clientX - 274) : Math.min(innerWidth - 270, e.clientX + 24)) + "px";
      preview.style.top = Math.max(70, e.clientY - 70) + "px";
    });
  });
}

/* ---------- video facades ---------- */
$$(".video-facade").forEach(f => {
  const play = () => {
    const id = f.getAttribute("data-video");
    const v = id === VIDEOS.lucero.featured.id ? VIDEOS.lucero.featured : VIDEOS.mrl.featured;
    f.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="' + v.title[lang].replace(/"/g, "") + '" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  };
  f.addEventListener("click", play);
  f.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(); } });
});

/* ---------- the desk (prepared answers, read aloud) ---------- */
let currentWorld = "all";
let voiceOn = localStorage.getItem("manifest-voice") !== "off";
const VOICE_TXT = { en:["VOICE ON","VOICE OFF"], es:["VOZ ACTIVADA","VOZ DESACTIVADA"], ar:["الصوت شغال","الصوت مقفول"] };
const SPEAK_LANG = { en:"en-US", es:"es-ES", ar:"ar-EG" };
function setSpeaking(on){
  const g = $("#guide"); if (!g) return;
  g.classList.toggle("speaking", on);
  g.classList.toggle("pose-point", on);
  if (!on) g.classList.remove("pose-hold");
}
let speakToken = 0;
function stopSpeak(){ speakToken++; stopClip(); if ("speechSynthesis" in window) speechSynthesis.cancel(); setSpeaking(false); }
let voiceCache = [];
function warmVoices(){
  if (!("speechSynthesis" in window)) return;
  voiceCache = speechSynthesis.getVoices();
}
if ("speechSynthesis" in window) {
  warmVoices();
  speechSynthesis.onvoiceschanged = warmVoices;
}
/* ---------- recorded voice (v10.7): one real male voice, all three languages ---------- */
const AUDIO_PACKS = (window.AUDIO_PACKS = window.AUDIO_PACKS || {});
const packLoads = {};
let clipAudio = null;
function stopClip(){ if (clipAudio) { try { clipAudio.pause(); } catch (e) {} clipAudio = null; } }
function loadPack(l){
  if (AUDIO_PACKS[l]) return Promise.resolve(true);
  if (packLoads[l]) return packLoads[l];
  packLoads[l] = new Promise(res => {
    const s = document.createElement("script");
    s.src = "audio-" + l + ".js?v=1081";
    s.onload = () => res(!!AUDIO_PACKS[l]);
    s.onerror = () => res(false);
    document.head.appendChild(s);
  });
  return packLoads[l];
}
function speakKey(key, fallbackText){
  if (!voiceOn) return;
  stopSpeak();
  const token = ++speakToken;
  loadPack(lang).then(ok => {
    if (token !== speakToken || !voiceOn) return;
    const src = ok && AUDIO_PACKS[lang] ? AUDIO_PACKS[lang][key] : null;
    if (!src) { speak(fallbackText); return; }
    clipAudio = new Audio(src);
    clipAudio.onplaying = () => { if (token === speakToken) setSpeaking(true); };
    clipAudio.onended = () => { if (token === speakToken) setSpeaking(false); };
    clipAudio.onerror = () => { if (token === speakToken) { setSpeaking(false); speak(fallbackText); } };
    const p = clipAudio.play();
    if (p && p.catch) p.catch(() => { if (token === speakToken) speak(fallbackText); });
  });
}

function speak(text){
  if (!voiceOn || !("speechSynthesis" in window)) return;
  stopSpeak();
  const token = ++speakToken;
  const parts = text.match(/[^.!?؟。]+[.!?؟。]*\s*/g) || [text];
  const chunks = [];
  let cur = "";
  parts.forEach(p => { if ((cur + p).length > 180 && cur.trim()) { chunks.push(cur); cur = p; } else cur += p; });
  if (cur.trim()) chunks.push(cur);
  const lg = SPEAK_LANG[lang] || "en-US";
  const vs = (voiceCache.length ? voiceCache : speechSynthesis.getVoices()).filter(v => v.lang && v.lang.indexOf(lg.slice(0,2)) === 0);
  let i = 0;
  const next = () => {
    if (token !== speakToken) return;
    if (i >= chunks.length) { setSpeaking(false); return; }
    const u = new SpeechSynthesisUtterance(chunks[i].trim());
    u.lang = lg; u.rate = 1;
    if (vs.length) u.voice = vs[0];
    u.onstart = () => { if (token === speakToken) setSpeaking(true); };
    u.onend = () => { i++; next(); };
    u.onerror = () => { if (token === speakToken) setSpeaking(false); };
    speechSynthesis.speak(u);
  };
  next();
}
function paintVoiceBtn(){
  const b = $("#voiceToggle"); if (!b) return;
  b.textContent = VOICE_TXT[lang][voiceOn ? 0 : 1];
  b.classList.toggle("voice-on", voiceOn);
  b.setAttribute("aria-pressed", voiceOn ? "true" : "false");
}
const vBtn = $("#voiceToggle");
if (vBtn) vBtn.addEventListener("click", () => { voiceOn = !voiceOn; localStorage.setItem("manifest-voice", voiceOn ? "on" : "off"); if (!voiceOn) stopSpeak(); paintVoiceBtn(); });

function openAnswer(item, btn, aloud){
  $$(".desk-q").forEach(x => x.classList.remove("on")); if (btn) btn.classList.add("on");
  const ans = $("#deskAnswer");
  ans.innerHTML = '<p class="a-text"></p>';
  ans.querySelector(".a-text").textContent = item.a[lang];
  if (item.go) {
    const a = document.createElement("a");
    a.className = "cta-link a-go"; a.href = item.go; a.textContent = GO_LABEL[lang] + " →";
    if (/^https?:/.test(item.go)) { a.target = "_blank"; a.rel = "noopener"; }
    ans.appendChild(a);
  }
  if (aloud) speakKey("q" + QA.indexOf(item), item.a[lang]);
}
let deskBuilt = false;
function buildDesk(world){
  currentWorld = world || "all";
  const box = $("#deskQuestions"); if (!box) return;
  box.innerHTML = "";
  QA.filter(q => currentWorld === "all" || q.w === currentWorld).forEach((item, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "desk-q"; b.textContent = item.q[lang];
    b.addEventListener("click", () => openAnswer(item, b, true));
    box.appendChild(b);
    if (i === 0 && !deskBuilt) openAnswer(item, b, false);
  });
  deskBuilt = true;
}
$$("#deskFilters button[data-world]").forEach(b => b.addEventListener("click", () => {
  $$("#deskFilters button[data-world]").forEach(x => x.classList.remove("on")); b.classList.add("on");
  buildDesk(b.getAttribute("data-world"));
}));

/* ---------- travelling post ---------- */
$("#tpForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#tpName").value.trim(), msg = $("#tpMsg").value.trim();
  const replyTo = $("#tpEmail").value.trim();
  const cat = $("#tpCat"); const catLabel = cat.options[cat.selectedIndex].textContent;
  if (!name || !msg) return;
  if (replyTo && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(replyTo)) {
    $("#tpStatus").textContent = I18N[lang].tp_bademail;
    $("#tpEmail").focus();
    return;
  }
  const btn = $("#tpForm").querySelector("button");
  if (btn) btn.disabled = true;
  const payload = { name: name, category: catLabel, message: msg, _subject: "Travelling Post — " + catLabel + " — from " + name, _template: "table" };
  if (replyTo) { payload.email = replyTo; payload._replyto = replyTo; }
  const sendPromise = fetch("https://formsubmit.co/ajax/" + EMAIL, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify(payload)
  }).then(r => r.json()).then(j => !!(j && (j.success === "true" || j.success === true))).catch(() => false);
  const svg = $("#tpRoute"), path = $("#tpPath"), dot = $("#tpDot");
  svg.classList.add("show");
  const len = path.getTotalLength(); const t0 = performance.now();
  (function step(t){
    const p = Math.min(1, (t - t0) / 1400);
    const pt = path.getPointAtLength(p * len);
    dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y);
    if (p < 1) requestAnimationFrame(step);
    else sendPromise.then(ok => {
      $("#tpStatus").textContent = ok ? I18N[lang].tp_sent : I18N[lang].tp_blocked;
      if (btn) btn.disabled = false;
      if (ok) $("#tpForm").reset();
    });
  })(t0);
});

/* ---------- the guide (dog assistant) ---------- */
let guideGreeted = false;
function guideSay(text, aloud, key){
  const b = $("#guideBubble"); if (b) b.textContent = text;
  if (aloud === false) return;
  if (key) speakKey(key, text); else speak(text);
}
function buildGuide(){
  const box = $("#guideQuestions"); if (!box) return;
  box.innerHTML = "";
  QA.forEach((item, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "gp-q"; b.textContent = item.q[lang];
    b.addEventListener("click", () => guideSay(item.a[lang], true, "q" + i));
    box.appendChild(b);
  });
  const bub = $("#guideBubble");
  if (bub && !bub.textContent) bub.textContent = I18N[lang].guide_hello;
}
const STOPWORDS = new Set(["how","does","did","the","what","when","which","who","whom","is","are","was","were","can","could","you","your","with","from","this","that","have","has","que","qué","como","cómo","cuando","cuándo","donde","dónde","cual","cuál","quien","quién","por","para","una","uno","los","las","del","هل","ما","ماذا","متى","أين","كيف","لماذا","من","هو","هي","في","على","إلى","عن","ايه","إيه","ازاي","امتى","ليه","عايز","عاوز","tell","please","know"]);
const PRICE_TOKENS = new Set(["cost","price","prices","precio","coste","much","سعر","اسعار","أسعار","بكام","تمن","ثمن"]);
const GUIDE_KEYS = [
  "novel libro novela رواية روايه story book كتاب قصة esclavos slaves عبيد fantasy فانتازيا zaman abeed about",
  "buy get order purchase comprar شراء اشتري follow seguir متابعة amazon reda دار رضا publish نشتري",
  "manga مانجا spanish español اسباني اسبانية version نسخة رسم ترجمة",
  "work job unival logistics شغل عمل وظيفة وظيفه trabajo empleo coordinator منسق لوجستيات بيشتغل شغال شغله وظيفته where فين",
  "career path history trayectoria مسار مهني خبرة experience vodafone edara sodic تاريخ",
  "tools odoo salesforce excel nafeza أدوات ادوات herramientas برامج systems أنظمة انظمة",
  "lucero youtube channel canal قناة قناه videos فيديو countries دول عالم curiosities",
  "mister novel spanish youtube channel canal قناة serie series مسلسل رواية اسباني",
  "children kids books libros niños niños اطفال أطفال كتب قصص amazon illustrated رسوم",
  "dog dogs perro perros كلب كلاب مدونة مدونه blog care training تربية تدريب",
  "train training dog perro كلب تدريب تربية help ayuda ساعدني teach علمني",
  "dog perro كلب warehouse مخزن vantec products منتجات صمامات valves assistant مساعد",
  "contact reach email correo تواصل اتصال ايميل إيميل mensaje رسالة parcel طرد اوصل اكلمه اتواصل اوصله",
  "open work collaborations jobs hire توظيف تعاون شغل عمل oportunidades freelance",
  "who you guide dog assistant asistente من انت مين eres quién كلب مرشد مساعد",
  "languages language idiomas لغات لغة لغه english inglés ingles عربي arabic spanish español اسباني يتكلم habla speaks speak"
];
function matchQuestion(text){
  const norm = s => s.toLowerCase()
    .replace(/[\u064B-\u0652]/g, "")
    .replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
    .replace(/[^\p{L}\p{N}\s]/gu, " ");
  const rawToks = norm(text).split(/\s+/).filter(Boolean);
  if (rawToks.includes("mister") || (" " + rawToks.join(" ") + " ").includes(" mr l ")) return QA[7];
  if (rawToks.includes("who") && rawToks.includes("you")) return QA[14];
  const toks = [...new Set(rawToks.filter(t => t.length >= 3 && !STOPWORDS.has(t)))];
  if (!toks.length) return null;
  const asksPrice = rawToks.some(t => PRICE_TOKENS.has(t));
  let best = null, bestScore = 0, bestQ = -1;
  QA.forEach((item, idx) => {
    const qHay = norm(item.q.en + " " + item.q.es + " " + item.q.ar + " " + (GUIDE_KEYS[idx] || ""));
    const aHay = norm(item.a[lang]);
    const curQ = norm(item.q[lang]);
    let score = 0, distinct = 0, qScore = 0, strongSingle = false;
    toks.forEach(t => {
      if (qHay.indexOf(t) >= 0) { const w = t.length >= 5 ? 3 : 2; score += w; distinct++; if (t.length >= 5) strongSingle = true; }
      else if (aHay.indexOf(t) >= 0) { score += 1; distinct++; }
      if (curQ.indexOf(t) >= 0) qScore += 1;
    });
    const ok = (distinct >= 2 && score >= 4) || (distinct === 1 && strongSingle && score >= 3);
    if (ok && (score > bestScore || (score === bestScore && qScore > bestQ))) { best = item; bestScore = score; bestQ = qScore; }
  });
  if (best && asksPrice) {
    const idx = QA.indexOf(best);
    const hay = norm(best.q.en + best.q.es + best.q.ar + " " + (GUIDE_KEYS[idx] || ""));
    if (!rawToks.some(t => PRICE_TOKENS.has(t) && hay.indexOf(t) >= 0)) return null;
  }
  return best;
}
const guideEl = $("#guide"), guidePanel = $("#guidePanel"), guideBtn = $("#guideBtn");
function setGuideOpen(open){
  guidePanel.hidden = !open;
  guideBtn.setAttribute("aria-expanded", open ? "true" : "false");
  if (!open) stopSpeak();
}
guideBtn.addEventListener("click", () => {
  const opening = guidePanel.hidden;
  setGuideOpen(opening);
  if (opening) {
    guideEl.classList.add("pose-hold");
    if (!guideGreeted) { guideGreeted = true; guideSay(I18N[lang].guide_hello, true, "greet"); }
    setTimeout(() => guideEl.classList.remove("pose-hold"), 2400);
    $("#guideClose").focus();
  }
});
$("#guideClose").addEventListener("click", () => setGuideOpen(false));
addEventListener("keydown", e => {
  if (e.key === "Escape" && !guidePanel.hidden) setGuideOpen(false);
});
$("#guideForm").addEventListener("submit", e => {
  e.preventDefault();
  const v = $("#guideInput").value.trim(); if (!v) return;
  $("#guideInput").value = "";
  const m = matchQuestion(v);
  if (m) guideSay(m.a[lang], true, "q" + QA.indexOf(m)); else guideSay(I18N[lang].guide_fallback, true, "fallback");
});
if (matchMedia("(hover:hover) and (prefers-reduced-motion: no-preference)").matches) {
  const tilt = $(".g-tilt", guideEl); let raf = null;
  addEventListener("mousemove", e => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = null;
      const r = $("#guideBtn").getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth;
      const dy = (e.clientY - (r.top + r.height / 2)) / innerHeight;
      tilt.style.transform = "rotateY(" + (dx * 14).toFixed(2) + "deg) rotateX(" + (-dy * 10).toFixed(2) + "deg)";
    });
  }, { passive:true });
  document.addEventListener("mouseleave", () => { tilt.style.transform = ""; });
}




/* ---------- v10.8: chapter accordions (Amir's dropdown arrows) ---------- */
function setChapter(sec, open){
  sec.classList.toggle("open", open);
  const b = sec.querySelector(".ch-toggle");
  if (b) b.setAttribute("aria-expanded", open ? "true" : "false");
}
function initChapters(){
  $$("section.chapter").forEach(sec => {
    const existing = sec.querySelector(".ch-toggle");
    if (existing) { existing.setAttribute("aria-label", I18N[lang].sec_toggle); return; }
    const kids = Array.from(sec.children);
    let cut = 0;
    while (cut < kids.length && cut < 3 && /^(P|H2)$/.test(kids[cut].tagName) && (kids[cut].classList.contains("mono-label") || kids[cut].classList.contains("chapter-title") || kids[cut].classList.contains("mono-meta") || kids[cut].classList.contains("lead"))) cut++;
    const body = document.createElement("div"); body.className = "ch-body";
    const inner = document.createElement("div"); inner.className = "ch-inner";
    kids.slice(cut).forEach(k => inner.appendChild(k));
    body.appendChild(inner); sec.appendChild(body);
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "ch-toggle"; btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", I18N[lang].sec_toggle);
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="M5 9l7 7 7-7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    btn.addEventListener("click", () => setChapter(sec, !sec.classList.contains("open")));
    sec.appendChild(btn);
    const title = sec.querySelector(".chapter-title");
    if (title) { title.style.cursor = "pointer"; title.addEventListener("click", () => setChapter(sec, !sec.classList.contains("open"))); }
    setChapter(sec, sec.id === "author");
  });
  const hash = (location.hash || "").slice(1);
  if (hash) { const t = document.getElementById(hash); if (t && t.classList.contains("chapter")) setChapter(t, true); }
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const t = document.getElementById(a.getAttribute("href").slice(1));
    if (t && t.classList.contains("chapter") && !t.classList.contains("open")) {
      setChapter(t, true);
      setTimeout(() => t.scrollIntoView({ block: "start" }), 380);
    }
  });
}

/* ---------- v10.6: episode hub, atlas, puppy checklist ---------- */
function buildEps(){
  const ul = $("#epsList"); if (!ul) return;
  ul.innerHTML = EPISODES.map(e =>
    '<li><span class="fil-d">' + e.d + '</span><a href="https://youtu.be/' + e.id + '" target="_blank" rel="noopener">' + e.t + '</a></li>'
  ).join("");
}
function buildAtlas(){
  const box = $("#atlasList"); if (!box) return;
  box.innerHTML = ATLAS.map(p =>
    '<div class="atlas-place"><p class="atlas-name">' + p.place[lang] + ' <span class="atlas-count">' + p.items.length + '</span></p>' +
    p.items.map(v => '<a class="atlas-vid" href="https://youtu.be/' + v.id + '" target="_blank" rel="noopener">' + v.t + '</a>').join("") +
    '</div>'
  ).join("");
}
function buildPup(){
  const box = $("#pupList"); if (!box) return;
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem("manifest-pup") || "[]"); } catch (e) { saved = []; }
  box.innerHTML = "";
  I18N[lang].pup_items.forEach((item, i) => {
    const lab = document.createElement("label");
    lab.className = "pup-item";
    const cb = document.createElement("input");
    cb.type = "checkbox"; cb.checked = !!saved[i];
    cb.addEventListener("change", () => {
      const cur = [];
      box.querySelectorAll("input[type=checkbox]").forEach(x => cur.push(x.checked));
      try { localStorage.setItem("manifest-pup", JSON.stringify(cur)); } catch (e) {}
      lab.classList.toggle("done", cb.checked);
    });
    if (cb.checked) lab.classList.add("done");
    lab.appendChild(cb);
    lab.appendChild(document.createTextNode(item));
    box.appendChild(lab);
  });
}

/* ---------- v10.5: filings, career tracker, desk tools, kennel note ---------- */
function buildFilings(){
  const ul = $("#filingsList"); if (!ul) return;
  ul.innerHTML = FILINGS.map(f =>
    '<li><span class="fil-d">' + f.d + '</span><a href="' + f.href + '" target="_blank" rel="noopener">' + f.text[lang] + '</a></li>'
  ).join("");
}
function normQ(s){ return (s || "").toLowerCase().replace(/[\u064B-\u065F\u0670]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي"); }
function applyTrack(){
  const inp = $("#trackInput"); if (!inp) return;
  const q = normQ(inp.value.trim());
  $$(".waybill tbody tr").forEach(tr => {
    tr.style.display = (!q || normQ(tr.textContent).includes(q)) ? "" : "none";
  });
}
const trackEl = $("#trackInput"); if (trackEl) trackEl.addEventListener("input", applyTrack);
function num(id){ const el = document.getElementById(id); if (!el) return NaN; const v = parseFloat(el.value); return isFinite(v) ? v : NaN; }
function calcDm(){
  const out = $("#dmOut"); if (!out) return;
  const d = I18N[lang];
  const dv = $("#dmDate").value, free = num("dmFree"), rate = num("dmRate"), boxes = num("dmBoxes") || 1;
  if (!dv || !isFinite(free) || !isFinite(rate)) { out.textContent = d.dm_wait; return; }
  const p = dv.split("-").map(Number);
  const exp = Date.UTC(p[0], p[1] - 1, p[2]) + free * 86400000;
  const now = new Date(); const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const left = Math.round((exp - today) / 86400000);
  const expStr = new Date(exp).toLocaleDateString(lang === "ar" ? "ar-EG" : lang === "es" ? "es-ES" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  let s = d.dm_until + ": " + expStr + " · ";
  if (left >= 0) s += left + " " + d.dm_left;
  else { const over = -left; s += over + " " + d.dm_over + " · " + d.dm_cost + ": " + (over * rate * boxes).toLocaleString(); }
  out.textContent = s;
}
["dmDate","dmFree","dmRate","dmBoxes"].forEach(id => { const el = document.getElementById(id); if (el) el.addEventListener("input", calcDm); });
function calcCb(){
  const out = $("#cbOut"); if (!out) return;
  const d = I18N[lang];
  const L = num("cbL"), W = num("cbW"), H = num("cbH"), pcs = num("cbPcs"), gross = num("cbGross"), div = num("cbDiv") || 6000;
  if (!isFinite(L) || !isFinite(W) || !isFinite(H) || !isFinite(pcs) || !isFinite(gross)) { out.textContent = d.cb_wait; return; }
  const cbm = L * W * H * pcs / 1000000;
  const vol = L * W * H * pcs / div;
  const charge = Math.max(gross, vol);
  const f = (n, dp) => n.toLocaleString(undefined, { minimumFractionDigits: dp, maximumFractionDigits: dp });
  out.textContent = d.cb_cbm + ": " + f(cbm, 3) + " m\u00B3 · " + d.cb_vol + ": " + f(vol, 1) + " kg · " + d.cb_charge + ": " + f(charge, 1) + " kg";
}
["cbL","cbW","cbH","cbPcs","cbGross","cbDiv"].forEach(id => { const el = document.getElementById(id); if (el) el.addEventListener("input", calcCb); });
function paintKennel(){
  const box = $("#kennelNote"); if (!box) return;
  try {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", hour: "numeric", hour12: false, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date());
    const g = k => Number(parts.find(x => x.type === k).value);
    const hour = g("hour") % 24;
    if (hour >= 22 || hour < 5) {
      const doy = Math.floor((Date.UTC(g("year"), g("month") - 1, g("day")) - Date.UTC(g("year"), 0, 0)) / 86400000);
      const tips = KENNEL_TIPS[lang] || KENNEL_TIPS.en;
      $("#kennelText").textContent = tips[doy % tips.length];
      box.hidden = false;
    } else box.hidden = true;
  } catch (e) { box.hidden = true; }
}

/* ---------- init language ---------- */
const qLang = new URLSearchParams(location.search).get("lang");
try { setLang(qLang || localStorage.getItem("manifest-lang") || "en", false); }
catch (err) { /* static page still reads; interactive layers degrade gracefully */ }
})();
