(function () {
  "use strict";
  var C = window.INVITE;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  };
  var text = function (id, v) { var el = $(id); if (el) el.textContent = v || ""; };

  document.title = C.pageTitle;

  /* ---------- Intro ---------- */
  text("introEyebrow", C.intro.eyebrow);
  text("introTitle", C.intro.title);
  text("introSub", C.intro.subtitle);
  text("introDate", C.intro.dateLine);
  text("sealHint", "✿ " + C.intro.sealHint + " ✿");

  var cssUrl = function (p) { return 'url("' + encodeURI(p) + '")'; };
  if (C.intro.background) {
    $("intro").style.setProperty("--intro-bg", cssUrl(C.intro.background));
  }
  if (typeof C.intro.overlay === "number") {
    $("intro").style.setProperty("--intro-overlay", C.intro.overlay);
  }

  /* ---------- Hero ---------- */
  if (C.hero.background) {
    var heroEl = $("hero");
    heroEl.classList.add("has-bg");
    heroEl.style.setProperty("--hero-bg", cssUrl(C.hero.background));
    if (typeof C.hero.overlay === "number") heroEl.style.setProperty("--hero-overlay", C.hero.overlay);
  }
  text("heroBlessing", C.hero.blessing);
  text("heroInvited", C.hero.invitedText);
  text("heroBride", C.hero.bride.name);
  text("heroBrideSub", C.hero.bride.details);
  text("heroWeds", C.hero.weds);
  text("heroGroom", C.hero.groom.name);
  text("heroGroomSub", C.hero.groom.details);
  text("heroDate", C.hero.dateLine);
  text("heroVenue", C.hero.venueLine);

  /* ---------- Families ---------- */
  var F = C.families;
  text("famKicker", F.kicker);
  text("famTitle", F.title);
  text("famText", F.text);
  text("famSignoff", F.signoff);
  text("famContacts", F.contacts);

  function personCard(p, icon) {
    var pic = p.photo
      ? '<img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '" loading="lazy" />'
      : icon;
    return '<div class="portrait">' + pic + "</div>" +
      "<h3>" + esc(p.name) + "</h3>" +
      '<p class="deg">' + esc(p.details) + "</p>" +
      '<p class="rel">' + esc(p.parentsLabel) + "</p>" +
      "<p>" + esc(p.parents) + "</p>" +
      "<p><em>" + esc(p.place) + "</em></p>";
  }
  $("brideCard").innerHTML = personCard(F.bride, "❀");
  $("groomCard").innerHTML = personCard(F.groom, "✦");

  /* ---------- Events ---------- */
  text("evKicker", C.eventsHeading.kicker);
  text("evTitle", C.eventsHeading.title);
  $("eventList").innerHTML = C.events.map(function (e) {
    var img = e.photo
      ? '<img src="' + esc(e.photo) + '" alt="' + esc(e.title) + '" loading="lazy" />'
      : "✺";
    return '<article class="event reveal">' +
      '<div class="event-img">' + img + "</div>" +
      '<div class="event-body">' +
      '<span class="tag">' + esc(e.tag) + "</span>" +
      "<h3>" + esc(e.title) + "</h3>" +
      '<p class="sub script">' + esc(e.subtitle) + "</p>" +
      '<div class="kv"><b>Date</b>' + esc(e.date) + "</div>" +
      '<div class="kv"><b>Timings</b>' + esc(e.time) + "<br><em>" + esc(e.timeNote) + "</em></div>" +
      '<div class="kv"><b>Venue</b>' + esc(C.venue.name) + "</div>" +
      '<a class="btn" target="_blank" rel="noopener" href="' + esc(C.venue.mapsUrl) + '">Get Directions</a>' +
      "</div></article>";
  }).join("");

  /* ---------- Venue ---------- */
  text("venKicker", C.venue.kicker);
  text("venName", C.venue.name);
  text("venAddr", C.venue.address);
  text("venDress", "Dress Code: " + C.venue.dressCode);
  $("venMap").href = C.venue.mapsUrl;
  text("venSign", C.venue.signoff);

  /* ---------- Countdown ---------- */
  var CD = C.countdown;
  text("cdKicker", CD.kicker);
  text("cdTitle", CD.title);
  text("cdText", CD.text);
  var target = new Date(CD.target).getTime();
  var pad = function (n) { return String(n).padStart(2, "0"); };
  function tick() {
    var diff = Math.max(0, target - Date.now());
    var s = Math.floor(diff / 1000);
    text("tDays", pad(Math.floor(s / 86400)));
    text("tHours", pad(Math.floor((s % 86400) / 3600)));
    text("tMins", pad(Math.floor((s % 3600) / 60)));
    text("tSecs", pad(s % 60));
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- Calendar ---------- */
  (function buildCalendar() {
    var y = CD.calendarYear, m = CD.calendarMonth - 1;
    var names = ["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"];
    text("calMonth", names[m] + " " + y);
    var first = new Date(y, m, 1).getDay();
    var days = new Date(y, m + 1, 0).getDate();
    var html = ["S","M","T","W","T","F","S"].map(function (d) { return '<div class="dow">' + d + "</div>"; }).join("");
    for (var i = 0; i < first; i++) html += "<div></div>";
    for (var d = 1; d <= days; d++) {
      var mark = CD.highlight && CD.highlight[d];
      html += mark
        ? '<div class="day hl" data-mark="' + esc(mark) + '">' + d + "</div>"
        : '<div class="day">' + d + "</div>";
    }
    $("calGrid").innerHTML = html;
    text("calLegend", CD.legend);
  })();

  /* ---------- Add to calendar (.ics) ---------- */
  $("addCal").addEventListener("click", function () {
    var E = C.calendarEvent;
    var clean = function (s) { return String(s).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n"); };
    var ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invitation//EN",
      "BEGIN:VEVENT",
      "UID:" + Date.now() + "@wedding-invitation",
      "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z",
      "DTSTART:" + E.start, "DTEND:" + E.end,
      "SUMMARY:" + clean(E.title),
      "LOCATION:" + clean(E.location),
      "DESCRIPTION:" + clean(E.description),
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "wedding.ics";
    document.body.appendChild(a); a.click(); a.remove();
  });

  /* ---------- Gallery ---------- */
  var G = C.gallery, slides = G.slides || [], idx = 0, timer;
  text("galKicker", G.kicker);
  text("galTitle", G.title);
  text("galText", G.text);
  var frame = $("slideFrame");

  function slideHTML(s) {
    return s.src ? '<img src="' + esc(s.src) + '" alt="' + esc(s.title) + '" />' : "❀";
  }
  function show(i) {
    if (!slides.length) return;
    idx = (i + slides.length) % slides.length;
    var s = slides[idx];
    frame.innerHTML = slideHTML(s);
    text("counter", pad(idx + 1) + " / " + pad(slides.length));
    text("slideTag", s.tag);
    text("slideTitle", s.title);
    text("slideCaption", s.caption);
  }
  function auto() { clearInterval(timer); timer = setInterval(function () { show(idx + 1); }, 4500); }
  $("prev").addEventListener("click", function () { show(idx - 1); auto(); });
  $("next").addEventListener("click", function () { show(idx + 1); auto(); });
  var lb = $("lightbox");
  function openLb() {
    var s = slides[idx]; if (!s) return;
    $("lbContent").innerHTML = slideHTML(s);
    lb.hidden = false;
  }
  frame.addEventListener("click", openLb);
  frame.addEventListener("keydown", function (e) { if (e.key === "Enter") openLb(); });
  $("lbClose").addEventListener("click", function () { lb.hidden = true; });
  lb.addEventListener("click", function (e) { if (e.target === lb) lb.hidden = true; });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") lb.hidden = true;
    if (!lb.hidden) return;
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
  show(0); auto();

  /* ---------- Closing ---------- */
  text("closeQuote", "“" + C.closing.quote + "”");
  text("closeSign", C.closing.signoff);

  /* ---------- Falling petals ---------- */
  (function petals() {
    var box = $("petals"), glyphs = ["✿", "❀", "✾", "❁"];
    for (var i = 0; i < 16; i++) {
      var p = document.createElement("span");
      p.textContent = glyphs[i % glyphs.length];
      p.style.left = Math.random() * 100 + "%";
      p.style.fontSize = 10 + Math.random() * 14 + "px";
      p.style.animationDuration = 9 + Math.random() * 10 + "s";
      p.style.animationDelay = -Math.random() * 15 + "s";
      box.appendChild(p);
    }
  })();

  /* ---------- Music ---------- */
  var bgm = $("bgm"), mbtn = $("musicBtn");
  if (C.music && C.music.src) {
    bgm.src = C.music.src;
    if (C.music.startAt) bgm.addEventListener("loadedmetadata", function () { bgm.currentTime = C.music.startAt; }, { once: true });
    mbtn.hidden = true;  // show button only if music is available
    bgm.addEventListener("canplay", function () { mbtn.hidden = false; });
    mbtn.addEventListener("click", function () {
      if (bgm.paused) { bgm.play().catch(function () {}); } else { bgm.pause(); }
    });
    bgm.addEventListener("play", function () { mbtn.classList.add("on"); mbtn.textContent = "♪ Pause"; });
    bgm.addEventListener("pause", function () { mbtn.classList.remove("on"); mbtn.textContent = "♪ Music"; });
  }

  /* ---------- Open the seal ---------- */
  $("sealBtn").addEventListener("click", function () {
    $("intro").classList.add("open");
    $("invitation").hidden = false;
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);
    if (C.music && C.music.src) bgm.play().catch(function () {});
    observe();
    setTimeout(function () { $("intro").style.display = "none"; }, 2000);
  });

  /* ---------- Scroll reveal ---------- */
  function observe() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    els.forEach(function (e) { io.observe(e); });
  }
})();
