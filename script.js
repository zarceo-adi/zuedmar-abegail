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
    <div class="ent-group${g.cols === 2 ? " two-col" : ""}${g.pair ? " pair" : ""}${g.subs ? " has-subs" : ""}"><h3>${esc(g.title)}</h3>${g.note ? `<em>${esc(g.note)}</em>` : ""}${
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
  /* flipbook: cover + photos. Sheet i has page 2i on its front and page 2i+1 on its back. The last sheet is never turned, so the empty back of the book is never shown. */
  const bookPics = [null, ...(C.gallery || []).flatMap((r) => r.items.map((it) => it.img))];   /* first page = the book cover (no picture) */
  if (bookPics.length % 2 === 0) bookPics.splice(1, 0, "");   /* blank inside-cover page so the last photo lands on the right-hand page */
  const sheetsN = Math.ceil(bookPics.length / 2), maxPos = sheetsN - 1;
  const pg = (src, cls) => src === null ? `<div class="face ${cls} cover"><img class="cover-img" src="assets/front.png" alt="Zuedmar and Abegail"></div>` : src ? `<div class="face ${cls}"><img src="${esc(src)}" alt="Prenup photo"></div>` : `<div class="face ${cls}"></div>`;
  grid.innerHTML = Array.from({ length: sheetsN }, (_, i) =>
    `<div class="sheet" style="z-index:${sheetsN - i}">${pg(bookPics[2 * i], "front")}${pg(bookPics[2 * i + 1], "back")}</div>`).join("");
  const sheets = [...grid.querySelectorAll(".sheet")];
  const dots = document.createElement("div");
  dots.className = "book-dots";
  dots.innerHTML = Array.from({ length: maxPos + 1 }, (_, i) => `<button type="button" aria-label="Page ${i + 1}"></button>`).join("");
  grid.after(dots);
  let pos = 0, bookVisible = true, autoTimer = null, stepTimer = null;
  const zTimers = [];
  function setSheet(i, on) {
    const s = sheets[i];
    s.classList.toggle("flipped", on);
    clearTimeout(zTimers[i]);
    zTimers[i] = setTimeout(() => (s.style.zIndex = on ? i + 1 : sheetsN - i), 1000);   /* swap stacking once the page passes the spine */
  }
  function paint() {
    grid.classList.toggle("closed", pos === 0);
    [...dots.children].forEach((d, i) => d.classList.toggle("on", i === pos));
  }
  function step(dir) {   /* dir +1 = next page, -1 = previous page */
    const to = pos + dir;
    if (to < 0 || to > maxPos) return;
    if (dir > 0) setSheet(pos, true); else setSheet(to, false);
    pos = to; paint();
  }
  function goTo(k) {   /* turns several pages, one after another */
    clearInterval(stepTimer);
    stepTimer = setInterval(() => {
      if (pos === k) return clearInterval(stepTimer);
      step(k > pos ? 1 : -1);
    }, 350);
  }
  function auto() {
    if (!bookVisible) return;
    if (pos < maxPos) step(1);
    else { sheets.forEach((_, i) => setSheet(i, false)); pos = 0; paint(); }   /* after the last page the book closes and starts again */
  }
  function restartAuto() {   /* any swipe/tap waits a full 3 seconds before the automatic turning continues */
    clearInterval(autoTimer);
    autoTimer = setInterval(auto, C.bookInterval || 3000);
  }
  paint(); restartAuto();
  if ("IntersectionObserver" in window)
    new IntersectionObserver((en) => (bookVisible = en[0].isIntersecting), { threshold: 0.2 }).observe(grid);
  dots.addEventListener("click", (e) => {
    const i = [...dots.children].indexOf(e.target.closest("button"));
    if (i < 0) return;
    goTo(i); restartAuto();
  });
  /* swipe left = next page, swipe right = previous page */
  let sx = null, sy = 0, swiped = false;
  grid.addEventListener("pointerdown", (e) => { sx = e.clientX; sy = e.clientY; swiped = false; });
  grid.addEventListener("pointerup", (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      swiped = true; clearInterval(stepTimer); step(dx < 0 ? 1 : -1); restartAuto();
    }
  });
  grid.addEventListener("pointercancel", () => (sx = null));
  grid.addEventListener("click", (e) => {
    if (swiped) { swiped = false; return; }
    const img = e.target.closest("img"); if (!img || img.classList.contains("cover-img")) return;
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
  $("#rsvpDeadline").textContent = (C.rsvp && C.rsvp.deadline) || ""; // deadline date comes from rsvp.deadline in config.js
  // Guest-name search: matches what the guest types against assets/guest_list.csv
  let guests = [], pickedName = "", titles = {};
  const nameIn = $("#guestName"), restEl = $("#rsvpRest");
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
    const gi = hi >= 0 ? rows[0].findIndex((h) => /gender/i.test(h)) : -1, si = hi >= 0 ? rows[0].findIndex((h) => /status/i.test(h)) : -1;
    titles = {}; // Gender M -> Mr.; F + Status W (married) -> Mrs.; F otherwise (single) -> Ms.
    body.forEach((r) => {
      const g = (gi >= 0 ? r[gi] || "" : "").trim().toUpperCase()[0], st = (si >= 0 ? r[si] || "" : "").trim().toUpperCase()[0];
      if (r[col]) titles[r[col]] = g === "M" ? "Mr." : g === "F" ? (st === "W" ? "Mrs." : "Ms.") : "";
    });
    return body.map((r) => r[col]).filter(Boolean);
  };
  // Try the CSV first (live file); if the browser blocks it (page opened by double-click), use the copy in assets/guest_list.js
  fetch("assets/guest_list.csv").then((r) => { if (!r.ok) throw 0; return r.text(); })
    .catch(() => window.GUEST_CSV || Promise.reject())
    .then((t) => { guests = parseCsv(t); })
    .catch(() => { $("#formMsg").textContent = "The guest list could not be loaded. Please try again later."; });

  // Smart name check (no suggestion list): the typed name needs at least 2 real name words that match one guest
  // (middle names/initials/titles are ignored, small typos are forgiven). A first name alone is never counted.
  const statusEl = $("#guestStatus"), READY = "Search your name to view your reservation.", SEARCHING = "Searching the guest list for your name...";
  const NOISE = new Set(["ma", "mr", "mrs", "ms", "miss", "mx", "dr", "engr", "ptr", "ptra", "atty", "jr", "junior", "sr", "ii", "iii"]);
  const words = (x) => x.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !NOISE.has(w)); // drops initials ("V."), titles, punctuation
  const dist = (a, b) => { // edit distance (typos)
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  };
  const allowed = (w) => (w.length <= 3 ? 0 : w.length <= 6 ? 1 : 2); // longer words forgive more typos
  const isJr = (t) => /(^|[^a-z])(jr|junior)([^a-z]|$)/i.test(t); // "Jr." / "Junior" tells apart father and son with the same name
  const guestWords = [], guestLasts = []; // cached per guest list (all words, and the last word of each name, e.g. both sides of "A / B")
  const score = (qw, gw, lasts) => { // match cost (lower is better): the typed last name must match a guest last name AND at least one other typed word must match; extra typed words are tolerated; else -1
    const used = new Set(); let total = 0;
    const lw = qw[qw.length - 1]; let lbest = null, ld = 99;
    lasts.forEach((g) => { const d = dist(lw, g); if (d < ld && d <= allowed(lw)) { ld = d; lbest = g; } });
    if (lbest === null) return -1;
    used.add(gw.indexOf(lbest)); total += ld;
    let hits = 0;
    for (const w of qw.slice(0, -1)) {
      let best = -1, bd = 99;
      gw.forEach((g, i) => { if (used.has(i)) return; const d = dist(w, g); if (d < bd && d <= allowed(w)) { bd = d; best = i; } });
      if (best < 0) { total += 0.3; continue; } // extra typed word (e.g. a second name the list doesn't have): allowed, but a weaker match
      used.add(best); total += bd; hits++;
    }
    return hits ? total : -1; // besides the last name, at least one typed word must match
  };
  const findGuest = (text) => { // -> { name } | { ambiguous: true } | null
    const qw = words(text), qJr = isJr(text);
    if (qw.length < 2) return null; // first name only does not count
    if (guestWords.length !== guests.length) {
      guestWords.length = guestLasts.length = 0;
      guests.forEach((g) => { guestWords.push(words(g)); guestLasts.push(g.split(/[\/&]/).map((p) => words(p).pop()).filter(Boolean)); });
    }
    let best = [], bs = 99;
    guests.forEach((g, i) => {
      let sc = score(qw, guestWords[i], guestLasts[i]);
      if (sc >= 0 && isJr(g) !== qJr) sc += 0.5; // prefer the guest whose Jr. matches what was typed (a half-typo tiebreaker)
      if (sc < 0) return;
      if (sc < bs) { bs = sc; best = [g]; } else if (sc === bs) best.push(g);
    });
    if (!best.length) return null;
    return new Set(best).size === 1 ? { name: best[0] } : { ambiguous: true };
  };
  // Auto search: shows the spinner while typing, then checks the guest list shortly after the guest stops typing
  let searchTimer = 0;
  // Name as shown to the guest: Mr./Mrs./Ms. from the Gender + Status columns (replaces any Mr./Mrs./Ms. already typed in the list)
  const withTitle = (n) => { const t = titles[n]; return t ? t + " " + n.replace(/^(mr|mrs|ms|miss)\.?\s+/i, "") : n; };
  const checkName = () => {
    const raw = nameIn.value.trim();
    clearTimeout(searchTimer);
    pickedName = ""; restEl.hidden = true; statusEl.classList.remove("found", "searching", "notfound");
    if (!raw) { statusEl.textContent = READY; return; }
    statusEl.textContent = SEARCHING; statusEl.classList.add("searching");
    searchTimer = setTimeout(() => {
      statusEl.classList.remove("searching");
      if (words(raw).length < 2) { // first name only does not count
        statusEl.textContent = "Please enter both your first and last name."; statusEl.classList.add("notfound"); return;
      }
      const hit = findGuest(raw);
      if (hit && hit.name) {
        pickedName = withTitle(hit.name); restEl.hidden = false; $("#formMsg").textContent = "";
        statusEl.textContent = "Invitation found. Welcome, " + pickedName + "."; statusEl.classList.add("found");
      } else if (hit) {
        statusEl.textContent = "More than one guest matches. Please type your full name."; statusEl.classList.add("notfound");
      } else {
        statusEl.textContent = "You are not on the guest list. I'm so sorry. Please check the spelling, or contact us if you think this is a mistake.";
        statusEl.classList.add("notfound");
      }
    }, 900);
  };
  nameIn.addEventListener("input", () => { $("#formMsg").textContent = ""; checkName(); }); // typing a new name clears the previous thank-you line
  nameIn.addEventListener("keydown", (e) => { if (e.key === "Enter") e.preventDefault(); }); // Enter doesn't submit the form from the name box

  // Choosing a response reveals the optional Message box and the Send RSVP button
  $("#attend").addEventListener("change", (e) => { $("#rsvpSend").hidden = !e.target.value; });

  const scriptUrl = (C.rsvp && C.rsvp.scriptUrl) || "";

  // Confirm RSVP: save the answer as a row in the Google Sheet
  $("#rsvpForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, msg = $("#formMsg"), btn = f.querySelector("button[type=submit]");
    if (!pickedName) { msg.textContent = "Please type your first and last name first."; return; }
    if (!f.attend.value) { msg.textContent = "Please select your response."; return; }
    if (!scriptUrl) { msg.textContent = "RSVP is not connected yet. Please contact us directly."; return; }
    btn.disabled = true; msg.textContent = "Sending your RSVP...";
    fetch(scriptUrl, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ name: pickedName, response: f.attend.value, message: f.msg.value.trim() }) })
      .then(() => { // saved: clear everything so the guest can RSVP another person right away, but keep the thank-you line
        const who = pickedName, yes = f.attend.value === "Joyfully accepts";
        f.reset(); nameIn.value = ""; checkName(); // checkName() with an empty box resets the status line, hides the fields and clears the selection
        $("#rsvpSend").hidden = true;
        msg.textContent = yes ? `Thank you, ${who}! Your RSVP is confirmed. We can't wait to see you.` : `Thank you for letting us know, ${who}. You will be missed.`;
        requestAnimationFrame(() => msg.scrollIntoView({ behavior: "smooth", block: "center" })); // the form just shrank: re-center the thank-you line on screen
      })
      .catch(() => { msg.textContent = "Sorry, something went wrong. Please try again."; })
      .finally(() => { btn.disabled = false; });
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
