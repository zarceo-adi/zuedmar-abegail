(function () {
  const C = window.WEDDING;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---- fill text from config ---- */
  document.querySelectorAll("[data-fill]").forEach((el) => {
    const v = C[el.dataset.fill];
    if (v === undefined) return;
    // Put the weekday on its own line: "Sunday, February 7, 2027" -> "Sunday" / "February 7, 2027"
    if (el.dataset.fill === "dateText" && v.includes(",")) {
      const i = v.indexOf(",");
      el.innerHTML = `${esc(v.slice(0, i))}<br>${esc(v.slice(i + 1).trim())}`;
    } else el.textContent = v;
  });
  // Wrap each letter of the names so a shimmer can travel from letter to letter
  document.querySelectorAll(".splash h1.script, .hero h1.script").forEach((h) => {
    h.querySelectorAll("span[data-fill]").forEach((sp) => {
      let n = 0; // each name restarts at 0, so both names shimmer in step (Z with A, U with B, ...)
      const t = sp.textContent;
      sp.setAttribute("aria-label", t);
      sp.innerHTML = [...t].map((c) => `<span class="ch" aria-hidden="true" data-c="${esc(c)}" style="--i:${n++}">${esc(c)}</span>`).join("");
    });
  });
  document.title = `${C.groom} & ${C.bride} — Wedding Invitation`;

  /* ---- hero slideshow ---- */
  const heroPics = (C.heroPhotos && C.heroPhotos.length ? C.heroPhotos : C.photos.slice(0, 1));
  // Hero slideshow.
  const slideSets = ["#heroBg"].map((sel) =>
    heroPics.map((p, i) => {
      const d = document.createElement("div");
      d.className = "hero-slide" + (i === 0 ? " active" : "");
      d.style.backgroundImage = `url("${p}")`;
      $(sel).appendChild(d);
      return d;
    }));
  if (heroPics.length > 1) {
    let cur = 0;
    setInterval(() => {
      slideSets.forEach((s) => s[cur].classList.remove("active"));
      cur = (cur + 1) % heroPics.length;
      slideSets.forEach((s) => s[cur].classList.add("active"));
    }, C.heroInterval || 5000);
  }

  /* ---- venue ---- */
  const VN = C.venue || {};
  $("#venueAddr").textContent = VN.address || "";
  $("#venueAerial").src = VN.aerial || "";
  $("#venuePhotos").innerHTML = (VN.photos || []).map((p) => `
    <figure><img src="${esc(p.img)}" alt="${esc(p.title || p.caption || "")}" loading="lazy"><figcaption>${esc(p.caption || "")}</figcaption></figure>`).join("");
  $("#venueMap").src = VN.mapEmbed || "";
  $("#venueRemind").textContent = VN.reminder || "";

  /* ---- entourage, timeline, attire swatches, gifts, FAQs, photos between sections ---- */
  $("#entourageGrid").innerHTML = (C.entourage || []).map((g) => `
    <div class="ent-group${g.cols === 2 ? " two-col" : ""}${g.subs ? " has-subs" : ""}"><h3>${esc(g.title)}</h3>${g.note ? `<em>${esc(g.note)}</em>` : ""}${
      g.side ? `<div class="ent-side">${g.side.map((col) => `<div>${col.map((n) => `<p>${esc(n)}</p>`).join("")}</div>`).join("")}</div>` :
      g.subs ? g.subs.map((s) => `<h4>${esc(s.label)}</h4><div class="ent-names">${s.names.map((n) => `<p>${esc(n)}</p>`).join("")}</div>`).join("")
             : `<div class="ent-names">${g.names.map((n) => `<p>${esc(n)}</p>`).join("")}</div>`}</div>`).join("");
  $("#timelineList").innerHTML = (C.timeline || []).map((t, i) => `
    <div class="tl2-row ${i % 2 ? "right" : "left"}">
      <div class="tl2-item reveal"><img class="tl2-icon" src="${esc(t.icon)}" alt="" loading="lazy"><b class="tl2-time">${esc(t.time)}</b><span class="tl2-sub">${esc(t.title)}</span></div>
      <i class="tl2-dot"></i>
    </div>`).join("");
  $("#attireList").innerHTML = (C.attire || []).map((g, i) => `
    <div class="attire-row ${i % 2 ? "flip" : ""}">
      <img class="attire-fig" src="${esc(g.image)}"${g.figWidth ? ` style="width:${esc(g.figWidth)};justify-self:center"` : ""} alt="${esc(g.title)} attire" loading="lazy">
      <div class="attire-txt">
        <h3>${esc(g.title)}</h3>
        ${g.lines.map((l) => `<p>${esc(l)}</p>`).join("")}
        <div class="pal">${(g.palette || []).map((p) => `<div class="pal-item"><i style="background:${esc(p.color)}"></i><span>${esc(p.name)}</span></div>`).join("")}</div>
      </div>
    </div>`).join("");
  $("#giftText").innerHTML = esc(C.giftNote || "").split("\n").join("<br>");
  $("#giftQrs").innerHTML = (C.gifts || []).map((g) => `
    <figure><img src="${esc(g.qr)}" alt="${esc(g.label)} QR code" loading="lazy"><figcaption>${esc(g.label)}</figcaption></figure>`).join("");
  $("#faqList").innerHTML = (C.faqs || []).map((f) => `
    <details><summary>${esc(f.q)}</summary><p>${esc(f.a).split("\n").join("<br>")}</p></details>`).join("");
  const breaks = document.querySelectorAll(".photo-break"), dp = C.dividerPhotos || [];
  breaks.forEach((el, i) => { if (dp.length) el.style.backgroundImage = `url("${dp[i % dp.length]}")`; else el.style.display = "none"; });

  /* ---- our story timeline (zigzag polaroids) ---- */
  $("#storyTl").innerHTML = (C.storyTimeline || []).map((s, i) => `
    <div class="st-row ${i % 2 ? "right" : "left"} reveal">
      <div class="st-photo"><img src="${esc(s.img)}" alt="${esc(s.text)}" loading="lazy"><span class="st-date">${esc(s.date)}</span></div>
      <i class="st-dot"></i>
      <p class="st-text">${esc(s.text)}</p>
    </div>`).join("");

  /* ---- gallery + lightbox ---- */
  const grid = $("#galleryGrid"), lb = $("#lightbox"), lbImg = lb.querySelector("img");
  grid.innerHTML = (C.gallery || []).map((r) => {
    const total = r.items.reduce((s, it) => s + it.w, 0);
    return `<div class="col-row" style="aspect-ratio:${total} / ${r.h}">${r.items.map((it) =>
      `<figure style="flex:${it.w} 1 0"><img src="${esc(it.img)}" alt="Prenup photo" loading="lazy"${it.pos ? ` style="object-position:${esc(it.pos)}"` : ""}></figure>`).join("")}</div>`;
  }).join("");
  grid.addEventListener("click", (e) => {
    const img = e.target.closest("img"); if (!img) return;
    lbImg.src = img.src; lb.hidden = false;
  });
  lb.addEventListener("click", () => (lb.hidden = true));
  document.addEventListener("keydown", (e) => e.key === "Escape" && (lb.hidden = true));

  /* ---- countdown ---- */
  const target = new Date(C.dateISO).getTime();
  const pad = (n) => String(n).padStart(2, "0");
  function tick() {
    let d = Math.max(0, target - Date.now());
    const days = Math.floor(d / 864e5); d %= 864e5;
    const h = Math.floor(d / 36e5); d %= 36e5;
    const m = Math.floor(d / 6e4), s = Math.floor((d % 6e4) / 1e3);
    $("#cd-d").textContent = pad(days); $("#cd-h").textContent = pad(h);
    $("#cd-m").textContent = pad(m); $("#cd-s").textContent = pad(s);
  }
  tick(); setInterval(tick, 1000);

  /* ---- music ---- */
  const bgm = $("#bgm"), mbtn = $("#musicBtn");
  let musicWanted = false;
  const hideMusicUI = () => { mbtn.style.display = "none"; };
  if (C.music) bgm.src = C.music; else hideMusicUI();
  bgm.volume = 0.6;
  bgm.addEventListener("error", hideMusicUI);
  // caption shows only while the music is not playing
  const setPlaying = (on) => { mbtn.classList.toggle("playing", on) };
  function playMusic() { musicWanted = true; return bgm.play().then(() => setPlaying(true)).catch(() => setPlaying(false)); }
  function pauseMusic() { bgm.pause(); setPlaying(false); }
  mbtn.addEventListener("click", () => {
    if (bgm.paused) playMusic(); else { musicWanted = false; pauseMusic(); }
  });

  /* ---- try to autoplay on load; if the browser blocks it, start on the first interaction ---- */
  if (C.music) {
    bgm.play().then(() => { musicWanted = true; setPlaying(true); }).catch(() => {
      const evs = ["pointerdown", "keydown", "touchstart", "wheel"];
      const start = () => { evs.forEach((ev) => removeEventListener(ev, start)); if (!musicWanted) playMusic(); };
      evs.forEach((ev) => addEventListener(ev, start, { passive: true }));
    });
  }

  /* ---- opening: tap anywhere -> the envelope video plays (all 5 s) -> the two halves part like a door ---- */
  const splash = $("#splash"), envVid = $("#envVid");
  const eL = $("#envL"), eR = $("#envR"), xL = eL.getContext("2d"), xR = eR.getContext("2d");
  const firstFrame = new Image(); firstFrame.src = "assets/envelope_first.jpg"; // shown until the video can draw (some phones won't preload video)
  let envRAF = 0, opened = false, cutAt = 0, onCut = null;
  envVid.muted = true;
  function sizeEnv() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    eL.width = eR.width = Math.max(2, Math.round(innerWidth * dpr / 2));
    eL.height = eR.height = Math.round(innerHeight * dpr);
  }
  function drawEnv() {
    envRAF = requestAnimationFrame(drawEnv);
    if (onCut && envVid.currentTime >= cutAt) { const f = onCut; onCut = null; envVid.pause(); f(); }   // stop the video at the cut time
    const useVideo = envVid.readyState >= 2 && envVid.videoWidth;
    const src = useVideo ? envVid : (firstFrame.complete && firstFrame.naturalWidth ? firstFrame : null);
    if (!src) return;
    const sw0 = useVideo ? envVid.videoWidth : firstFrame.naturalWidth, sh0 = useVideo ? envVid.videoHeight : firstFrame.naturalHeight;
    const W = innerWidth, H = innerHeight, s = Math.max(W / sw0, H / sh0);   // "cover" fit
    const sw = W / s, sh = H / s, sx = (sw0 - sw) / 2, sy = (sh0 - sh) / 2;
    xL.drawImage(src, sx, sy, sw / 2, sh, 0, 0, eL.width, eL.height);
    xR.drawImage(src, sx + sw / 2, sy, sw / 2, sh, 0, 0, eR.width, eR.height);
  }
  sizeEnv(); addEventListener("resize", sizeEnv); drawEnv();

  function openDoors() {
    splash.classList.add("open");                       // the two halves slide apart
    document.body.classList.remove("locked");
    setTimeout(() => $("#nav").classList.add("show"), 1500);
    setTimeout(() => { splash.classList.add("gone"); cancelAnimationFrame(envRAF); envVid.pause(); }, 2200);
  }
  function startOpening() {
    if (opened) return;
    opened = true;
    splash.classList.add("playing");                    // hides the "tap anywhere" text
    if (C.music) playMusic();                           // this tap is what allows audio
    envVid.muted = C.envelopeSound === false;           // set envelopeSound:false in config.js to mute the video's own sound
    let done = false;
    const HOLD = (C.envelopeHold ?? 3) * 1000;           // pause on the last frame before the doors split
    const finish = () => { if (!done) { done = true; setTimeout(openDoors, HOLD); } };
    envVid.addEventListener("ended", finish, { once: true });
    envVid.addEventListener("error", finish, { once: true });
    cutAt = C.envelopeCut || 0;                          // config.js: envelopeCut = seconds of the video to play (0 = whole video)
    if (cutAt) onCut = finish;
    envVid.currentTime = 0;
    envVid.play().catch(finish);
    setTimeout(finish, (cutAt || 5) * 1000 + 800);       // safety net in case "ended" never fires
  }
  splash.addEventListener("click", startOpening);
  splash.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); startOpening(); } });

  /* ---- video (YouTube or local file); pauses music while playing ---- */
  const box = $("#videoBox"), V = C.video || {};
  if (V.youtube) {
    box.innerHTML = '<div id="ytPlayer"></div>';
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(s);
    window.onYouTubeIframeAPIReady = () => new YT.Player("ytPlayer", {
      videoId: V.youtube, width: "100%", height: "100%",
      playerVars: { rel: 0, modestbranding: 1, playsinline: 1 },
      events: { onStateChange: (e) => {
        if (e.data === 1) pauseMusic();
        else if ((e.data === 2 || e.data === 0) && musicWanted) playMusic();
      } }
    });
  } else if (V.file) {
    box.innerHTML = `<video controls playsinline preload="metadata" poster="${esc(V.poster || "")}" src="${esc(V.file)}"></video>`;
    const v = box.querySelector("video");
    v.addEventListener("play", pauseMusic);
    v.addEventListener("pause", () => musicWanted && playMusic());
    v.addEventListener("ended", () => musicWanted && playMusic());
  } else {
    box.innerHTML = '<div class="video-ph">Your prenup video appears here.<br>Set <b>video</b> in config.js.</div>';
  }

  /* ---- RSVP ---- */
  // Guest-name search: matches what the guest types against assets/guest_list.csv
  let guests = [], pickedName = "";
  const nameIn = $("#guestName"), listEl = $("#guestList"), restEl = $("#rsvpRest");
  const parseCsv = (txt) => {
    const rows = txt.replace(/^﻿/, "").split(/\r?\n/).map((l) => {
      const out = []; let cur = "", q = false;
      for (const ch of l) {
        if (ch === '"') q = !q;
        else if (ch === "," && !q) { out.push(cur.trim()); cur = ""; }
        else cur += ch;
      }
      out.push(cur.trim()); return out;
    }).filter((r) => r.some(Boolean));
    if (!rows.length) return [];
    const hi = rows[0].findIndex((h) => /name/i.test(h)); // header row has a "name" column?
    const col = hi >= 0 ? hi : 0, body = hi >= 0 ? rows.slice(1) : rows;
    return body.map((r) => r[col]).filter(Boolean);
  };
  // Try the CSV first (live file); if the browser blocks it (page opened by double-click), use the copy in assets/guest_list.js
  fetch("assets/guest_list.csv").then((r) => { if (!r.ok) throw 0; return r.text(); })
    .catch(() => window.GUEST_CSV || Promise.reject())
    .then((t) => { guests = parseCsv(t); })
    .catch(() => { $("#formMsg").textContent = "The guest list could not be loaded. Please try again later."; });

  let items = [], act = -1;
  const closeList = () => { listEl.hidden = true; nameIn.setAttribute("aria-expanded", "false"); act = -1; };
  const statusEl = $("#guestStatus"), READY = "Ready - enter your name above";
  const pick = (n) => {
    pickedName = n; nameIn.value = n; closeList(); restEl.hidden = false; $("#formMsg").textContent = "";
    statusEl.textContent = "Invitation found. Welcome, " + n + "."; statusEl.classList.add("found");
  };
  const showMatches = () => {
    const q = nameIn.value.trim().toLowerCase();
    if (nameIn.value !== pickedName) { // typing again clears the selection
      pickedName = ""; restEl.hidden = true; statusEl.textContent = READY; statusEl.classList.remove("found");
    }
    if (!q) { closeList(); return; }
    items = guests.filter((g) => g.toLowerCase().includes(q)).slice(0, 8);
    listEl.innerHTML = "";
    if (!items.length) {
      const li = document.createElement("li"); li.className = "none"; li.textContent = "No match found. Please check the spelling.";
      listEl.appendChild(li);
    } else items.forEach((n, i) => {
      const li = document.createElement("li"); li.setAttribute("role", "option"); li.textContent = n;
      li.addEventListener("mousedown", (e) => { e.preventDefault(); pick(n); }); // mousedown so it fires before the input loses focus
      listEl.appendChild(li);
    });
    act = -1; listEl.hidden = false; nameIn.setAttribute("aria-expanded", "true");
  };
  nameIn.addEventListener("input", showMatches);
  nameIn.addEventListener("focus", () => { if (!pickedName && nameIn.value.trim()) showMatches(); });
  nameIn.addEventListener("blur", closeList);
  nameIn.addEventListener("keydown", (e) => {
    const lis = [...listEl.querySelectorAll("li[role=option]")];
    if (e.key === "Escape") closeList();
    else if (lis.length && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      act = (act + (e.key === "ArrowDown" ? 1 : -1) + lis.length) % lis.length;
      lis.forEach((li, i) => li.classList.toggle("active", i === act));
    } else if (e.key === "Enter" && !listEl.hidden) { e.preventDefault(); if (act >= 0) pick(items[act]); }
  });

  // Choosing a response reveals the optional Message box and the Send RSVP button
  $("#attend").addEventListener("change", (e) => { $("#rsvpSend").hidden = !e.target.value; });

  $("#rsvpForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, msg = $("#formMsg");
    if (!pickedName) { msg.textContent = "Please select your name from the list."; return; }
    if (!f.attend.value) { msg.textContent = "Please select your response."; return; }
    if (C.rsvp.formUrl) { window.open(C.rsvp.formUrl, "_blank", "noopener"); return; }
    const body = `Name: ${f.name.value}\nReply: ${f.attend.value}\nMessage: ${f.msg.value.trim() || "(none)"}`;
    location.href = `mailto:${C.rsvp.email}?subject=${encodeURIComponent("RSVP — " + f.name.value)}&body=${encodeURIComponent(body)}`;
    msg.textContent = "Thank you! Your email app should open — just press send.";
  });

  /* ---- scroll reveal ---- */
  const io = new IntersectionObserver((en) => en.forEach((x) => {
    if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---- falling petals (start immediately, so they also fall on the Open Invitation screen) ---- */
  startPetals();
  function startPetals() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = $("#petals"), cx = cv.getContext("2d");
    const resize = () => { cv.width = innerWidth; cv.height = innerHeight; };
    resize(); addEventListener("resize", resize);
    const n = innerWidth < 640 ? 14 : 28;
    const mk = (top) => ({
      x: Math.random() * cv.width, y: top ? -20 : Math.random() * cv.height,
      r: 5 + Math.random() * 7, vy: 0.5 + Math.random() * 1, vx: 0.3 - Math.random() * 0.6,
      a: Math.random() * 6.28, va: 0.01 + Math.random() * 0.03,
      c: ["#8c1d38", "#a8324d", "#d9a5ae", "#6d1226"][(Math.random() * 4) | 0]
    });
    const ps = Array.from({ length: n }, () => mk(false));
    (function loop() {
      cx.clearRect(0, 0, cv.width, cv.height);
      ps.forEach((p, i) => {
        p.y += p.vy; p.x += p.vx + Math.sin(p.a) * 0.6; p.a += p.va;
        if (p.y > cv.height + 20) ps[i] = mk(true);
        cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.globalAlpha = 0.7;
        cx.fillStyle = p.c; cx.beginPath();
        cx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, 6.28); cx.fill(); cx.restore();
      });
      requestAnimationFrame(loop);
    })();
  }
})();
