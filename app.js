/* THE MANIFEST — engine. No dependencies; works with JS CDNs absent. */
(function(){
"use strict";
const $ = (s, c) => (c||document).querySelector(s);
const $$ = (s, c) => Array.from((c||document).querySelectorAll(s));
const GO_LABEL = {en:"Go there", es:"Ir allí", ar:"روح هناك"};
const EMAIL = "amiramin60@gmail.com";
let lang = "en";

/* ---------- preloader ---------- */
const pre = $("#preloader");
if (sessionStorage.getItem("manifest-seen")) { pre.remove(); }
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
  $("#excerptText").textContent = d.excerpt[l];
  $("#luceroTitle").textContent = VIDEOS.lucero.featured.title[l];
  $("#mrlTitle").textContent = VIDEOS.mrl.featured.title[l];
  // ticker
  const t = d.ticker.repeat(4);
  $("#tickerTrack").textContent = t + t;
  // roles
  roleIdx = 0; $("#roleRotator").textContent = d.roles[0];
  // lang buttons
  $$(".lang-switch button").forEach(b => b.classList.toggle("on", b.getAttribute("data-lang") === l));
  buildDesk(currentWorld);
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
setInterval(() => {
  const roles = I18N[lang].roles; if (!roles || roles.length < 2) return;
  const el = $("#roleRotator"); if (!el) return;
  el.classList.add("swap");
  setTimeout(() => { roleIdx = (roleIdx + 1) % roles.length; el.textContent = roles[roleIdx]; el.classList.remove("swap"); }, 360);
}, 3400);

/* ---------- Cairo clock ---------- */
function tickClock(){
  try {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone:"Africa/Cairo", hour:"2-digit", minute:"2-digit", second:"2-digit", hour12:false });
    const fmt2 = new Intl.DateTimeFormat("en-GB", { timeZone:"Africa/Cairo", hour:"2-digit", minute:"2-digit", hour12:false });
    const c1 = $("#cairoClock"), c2 = $("#footClock");
    if (c1) c1.textContent = "CAIRO " + fmt.format(new Date());
    if (c2) c2.textContent = "CAIRO " + fmt2.format(new Date());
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
      preview.style.left = Math.min(innerWidth - 270, e.clientX + 24) + "px";
      preview.style.top = Math.max(70, e.clientY - 70) + "px";
    });
  });
}

/* ---------- video facades ---------- */
$$(".video-facade").forEach(f => {
  const play = () => {
    const id = f.getAttribute("data-video");
    f.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="YouTube video" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  };
  f.addEventListener("click", play);
  f.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(); } });
});

/* ---------- the desk (prepared answers, read aloud) ---------- */
let currentWorld = "all";
let voiceOn = true;
const VOICE_TXT = { en:["VOICE ON","VOICE OFF"], es:["VOZ ACTIVADA","VOZ DESACTIVADA"], ar:["الصوت شغال","الصوت مقفول"] };
const SPEAK_LANG = { en:"en-US", es:"es-ES", ar:"ar-EG" };
function stopSpeak(){ if ("speechSynthesis" in window) speechSynthesis.cancel(); }
function speak(text){
  if (!voiceOn || !("speechSynthesis" in window)) return;
  stopSpeak();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = SPEAK_LANG[lang] || "en-US"; u.rate = 1;
  const vs = speechSynthesis.getVoices().filter(v => v.lang && v.lang.indexOf(u.lang.slice(0,2)) === 0);
  if (vs.length) u.voice = vs[0];
  speechSynthesis.speak(u);
}
function paintVoiceBtn(){
  const b = $("#voiceToggle"); if (!b) return;
  b.textContent = VOICE_TXT[lang][voiceOn ? 0 : 1];
  b.classList.toggle("voice-on", voiceOn);
  b.setAttribute("aria-pressed", voiceOn ? "true" : "false");
}
const vBtn = $("#voiceToggle");
if (vBtn) vBtn.addEventListener("click", () => { voiceOn = !voiceOn; if (!voiceOn) stopSpeak(); paintVoiceBtn(); });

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
  if (aloud) speak(item.a[lang]);
}
function buildDesk(world){
  currentWorld = world || "all";
  stopSpeak();
  const box = $("#deskQuestions"); if (!box) return;
  box.innerHTML = "";
  QA.filter(q => currentWorld === "all" || q.w === currentWorld).forEach((item, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "desk-q"; b.textContent = item.q[lang];
    b.addEventListener("click", () => openAnswer(item, b, true));
    box.appendChild(b);
    if (i === 0) openAnswer(item, b, false);
  });
}
$$("#deskFilters button").forEach(b => b.addEventListener("click", () => {
  $$("#deskFilters button").forEach(x => x.classList.remove("on")); b.classList.add("on");
  buildDesk(b.getAttribute("data-world"));
}));

/* ---------- travelling post ---------- */
$("#tpForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#tpName").value.trim(), msg = $("#tpMsg").value.trim();
  const cat = $("#tpCat"); const catLabel = cat.options[cat.selectedIndex].textContent;
  if (!name || !msg) return;
  const svg = $("#tpRoute"), path = $("#tpPath"), dot = $("#tpDot");
  svg.classList.add("show");
  const len = path.getTotalLength(); const t0 = performance.now();
  (function step(t){
    const p = Math.min(1, (t - t0) / 1400);
    const pt = path.getPointAtLength(p * len);
    dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y);
    if (p < 1) requestAnimationFrame(step);
    else {
      $("#tpStatus").textContent = I18N[lang].tp_sent;
      const subject = encodeURIComponent("Travelling Post — " + catLabel + " — from " + name);
      const body = encodeURIComponent(msg + "\n\n— " + name + " (via amiramin60.github.io)");
      window.open("https://mail.google.com/mail/?view=cm&fs=1&to=" + EMAIL + "&su=" + subject + "&body=" + body, "_blank");
    }
  })(t0);
});

/* ---------- init language ---------- */
const qLang = new URLSearchParams(location.search).get("lang");
setLang(qLang || localStorage.getItem("manifest-lang") || "en", false);
})();
