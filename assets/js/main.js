(function () {
  "use strict";
  var S = window.SITE;
  var $ = function (id) { return document.getElementById(id); };

  // ---------- Dil ----------
  var lang = "tr";
  try {
    var saved = localStorage.getItem("lang");
    if (saved === "tr" || saved === "en") lang = saved;
    else if ((navigator.language || "").slice(0, 2) !== "tr") lang = "en";
  } catch (e) {}

  function t(v) {
    if (v == null) return "";
    if (typeof v === "string" || typeof v === "number") return String(v);
    return v[lang] != null ? v[lang] : v.tr;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var MONTHS = {
    tr: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"],
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  };
  function fmtDate(iso) {
    var p = iso.split("-");
    var m = MONTHS[lang][parseInt(p[1], 10) - 1];
    return p[2] ? parseInt(p[2], 10) + " " + m + " " + p[0] : m + " " + p[0];
  }

  // ---------- İkonlar ----------
  var ICONS = {
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/></svg>',
    medium: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'
  };
  var SOCIAL_NAMES = { linkedin: "LinkedIn", github: "GitHub", medium: "Medium", youtube: "YouTube" };

  function socialsHTML() {
    var html = Object.keys(S.links).map(function (k) {
      return '<li><a href="' + S.links[k] + '" target="_blank" rel="noopener" aria-label="' + SOCIAL_NAMES[k] + '" title="' + SOCIAL_NAMES[k] + '">' + ICONS[k] + "</a></li>";
    }).join("");
    return html + '<li><a href="mailto:' + S.email + '" aria-label="E-posta" title="E-posta">' + ICONS.mail + "</a></li>";
  }

  var KIND = {
    devops: { label: "DevOps", color: "#c8d96f" },
    ml: { label: "Machine Learning", color: "#e3a857" },
    data: { label: "Graph / Data", color: "#8fc7b5" },
    web: { label: "Web", color: "#b9a4e0" },
    embedded: { label: "Embedded", color: "#e08f7a" }
  };

  // ---------- Render ----------
  var certsExpanded = false;

  function render() {
    document.documentElement.lang = lang;
    var ui = S.ui;

    // nav
    $("nav").innerHTML = Object.keys(ui.nav).map(function (k) {
      return '<a href="#' + k + '" data-nav="' + k + '">' + esc(t(ui.nav[k])) + "</a>";
    }).join("");
    $("langBtn").textContent = lang === "tr" ? "EN" : "TR";

    // section titles
    document.querySelectorAll("[data-sec]").forEach(function (el) {
      el.textContent = t(ui.sections[el.getAttribute("data-sec")]);
    });

    // hero
    $("heroLoc").textContent = t(S.location);
    $("heroRole").textContent = t(ui.role);
    $("heroTagline").textContent = t(ui.tagline);
    $("ctaContact").textContent = t(ui.getInTouch);
    var cv = $("ctaCv");
    cv.href = S.cvFile;
    cv.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16"/></svg>' + esc(t(ui.downloadCv));
    $("heroSocials").innerHTML = socialsHTML();

    // about
    $("aboutText").innerHTML = t(S.about).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    $("stats").innerHTML = S.stats.map(function (s) {
      return '<div class="stat"><b>' + esc(s.value) + "</b><span>" + esc(t(s.label)) + "</span></div>";
    }).join("");

    // experience
    $("timeline").innerHTML = S.experience.map(function (e) {
      return '<li class="tl-item reveal"><div><h3>' + esc(t(e.role)) + '</h3><div class="tl-org">' + esc(t(e.org)) +
        '</div></div><span class="tl-date">' + esc(t(e.date)) + "</span><ul>" +
        t(e.items).map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></li>";
    }).join("");

    $("education").innerHTML = S.education.map(function (e) {
      var planned = /plan/i.test(t(e.date)) || /planlanan/i.test(t(e.date));
      return '<div class="edu reveal' + (planned ? " planned" : "") + '"><span class="edu-date">' + esc(t(e.date)) + "</span><h4>" +
        esc(t(e.degree)) + "</h4><p>" + esc(t(e.school)) + "</p>" + (e.note ? '<p class="edu-note">' + esc(t(e.note)) + "</p>" : "") + "</div>";
    }).join("");

    // projects
    $("projectsGrid").innerHTML = S.projects.map(function (p) {
      var k = KIND[p.kind] || KIND.devops;
      return '<article class="project reveal" style="--glow:' + k.color + '"><span class="kind">' + k.label + "</span><h3>" +
        esc(t(p.title)) + "</h3><p>" + esc(t(p.desc)) + '</p><ul class="tags">' +
        p.tags.map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("") + "</ul></article>";
    }).join("");


    // writing
    $("writingIntro").textContent = t(ui.writingIntro);
    var ap = $("allPosts"); ap.href = S.links.medium; ap.textContent = t(ui.allPosts);
    $("posts").innerHTML = S.posts.map(function (p) {
      return '<li class="reveal"><a href="' + p.url + '" target="_blank" rel="noopener"><time datetime="' + p.date + '">' +
        fmtDate(p.date) + '</time><span class="p-title">' + esc(p.title) + '</span><span class="p-topic">' + esc(p.topic) + "</span></a></li>";
    }).join("");
    var vc = $("videoCard"); vc.href = S.links.youtube;
    $("videoText").textContent = t(ui.videoText);
    $("videoCta").textContent = t(ui.videoCta) + " ↗";

    // skills
    $("skillsGrid").innerHTML = S.skills.map(function (g) {
      return '<div class="skill-group reveal"><h4>' + esc(t(g.group)) + "</h4><ul>" +
        g.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></div>";
    }).join("");

    $("langsHead").textContent = t(ui.languages);
    $("langs").innerHTML = S.spoken.map(function (l) {
      return '<div class="lang-item"><div>' + esc(t(l.lang)) + "<span>" + esc(t(l.level)) +
        '</span></div><div class="bar"><i style="--w:' + l.pct + '%"></i></div></div>';
    }).join("");

    renderCerts();

    $("community").innerHTML = S.community.map(function (c) {
      return '<li class="reveal"><b>' + esc(t(c.name)) + "</b><span>" + esc(t(c.detail)) + "</span></li>";
    }).join("");

    // contact
    $("contactText").textContent = t(ui.contactText);
    var cm = $("contactMail"); cm.href = "mailto:" + S.email; cm.textContent = S.email;
    $("contactSocials").innerHTML = socialsHTML();
    $("footerNote").textContent = t(ui.footer);
    $("year").textContent = new Date().getFullYear();

    observe();
    highlightNav();
  }

  function renderCerts() {
    var sorted = S.certs.slice().sort(function (a, b) {
      if (!!b.highlight - !!a.highlight) return !!b.highlight - !!a.highlight;
      return b.date.localeCompare(a.date);
    });
    $("certs").innerHTML = sorted.map(function (c, i) {
      var cls = (c.highlight ? "hl" : "") + (!certsExpanded && i >= 8 ? " hidden" : "");
      return '<li class="' + cls + '"><span class="c-name">' + esc(c.name) + "<small>" + esc(c.by) +
        '</small></span><time datetime="' + c.date + '">' + fmtDate(c.date) + "</time></li>";
    }).join("");
    $("certToggle").textContent = certsExpanded
      ? t(S.ui.showLessCerts)
      : t(S.ui.showAllCerts) + " (" + S.certs.length + ")";
  }

  // ---------- Etkileşim ----------
  $("langBtn").addEventListener("click", function () {
    lang = lang === "tr" ? "en" : "tr";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    render();
  });

  $("certToggle").addEventListener("click", function () {
    certsExpanded = !certsExpanded;
    renderCerts();
  });

  var menuBtn = $("menuBtn"), nav = $("nav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); }
  });

  var topbar = $("topbar");
  function onScroll() {
    topbar.classList.toggle("scrolled", window.scrollY > 40);
    highlightNav();
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  function highlightNav() {
    var ids = Object.keys(S.ui.nav), current = null;
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id;
    });
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === current);
    });
  }

  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 }) : null;

  function observe() {
    var targets = document.querySelectorAll(".reveal:not(.in), .langs-wrap:not(.in)");
    targets.forEach(function (el, i) {
      if (!io) { el.classList.add("in"); return; }
      if (el.classList.contains("reveal")) el.style.transitionDelay = (i % 6) * 60 + "ms";
      io.observe(el);
    });
  }

  // ---------- Hero: miselyum / ağ animasyonu ----------
  function network() {
    var c = $("network"); if (!c || !c.getContext) return;
    var ctx = c.getContext("2d");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var w, h, dpr, nodes = [], mouse = { x: -999, y: -999 };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(110, (w * h) / 12000));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
          r: Math.random() * 1.6 + .6, hub: Math.random() < .08
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      var maxD = 140;
      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i];
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < maxD) {
            var mx = (a.x + b.x) / 2 - mouse.x, my = (a.y + b.y) / 2 - mouse.y;
            var near = Math.sqrt(mx * mx + my * my) < 160;
            ctx.strokeStyle = near ? "rgba(227,168,87," + (1 - d / maxD) * .55 + ")" : "rgba(200,217,111," + (1 - d / maxD) * .22 + ")";
            ctx.lineWidth = near ? 1 : .7;
            ctx.beginPath();
            // hafif kavisli "hif" çizgisi
            var cx = (a.x + b.x) / 2 + (dy * .12), cy = (a.y + b.y) / 2 - (dx * .12);
            ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(cx, cy, b.x, b.y);
            ctx.stroke();
          }
        }
      }
      for (var k = 0; k < nodes.length; k++) {
        var n = nodes[k];
        ctx.fillStyle = n.hub ? "rgba(227,168,87,.9)" : "rgba(200,217,111,.7)";
        ctx.beginPath(); ctx.arc(n.x, n.y, n.hub ? n.r + 1.4 : n.r, 0, Math.PI * 2); ctx.fill();
      }
    }

    function step() {
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx; n.y += n.vy;
        if (n.x < -20) n.x = w + 20; if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20; if (n.y > h + 20) n.y = -20;
      }
      draw();
      if (running) raf = requestAnimationFrame(step);
    }

    var raf, running = false;
    resize();
    if (reduce) { draw(); }
    else {
      var vis = new IntersectionObserver(function (e) {
        running = e[0].isIntersecting;
        if (running) { cancelAnimationFrame(raf); raf = requestAnimationFrame(step); }
      });
      vis.observe(c);
    }
    window.addEventListener("resize", function () { resize(); if (reduce) draw(); });
    c.parentElement.addEventListener("mousemove", function (e) {
      var r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    c.parentElement.addEventListener("mouseleave", function () { mouse.x = mouse.y = -999; });
  }

  render();
  onScroll();
  network();
})();
