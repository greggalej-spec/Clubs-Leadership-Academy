/* Renders the data-driven parts of every page from window.SITE_DATA.
   Routine content updates happen in data/site-data.js, not here.
   Each page declares itself via <body data-page="...">. */
(function () {
  var D = window.SITE_DATA || {};
  var page = document.body.getAttribute("data-page") || "";

  /* ================= shared ================= */

  document.querySelectorAll("[data-cohort-num]").forEach(function (el) {
    el.textContent = String(D.currentCohort || "");
  });
  document.querySelectorAll("[data-cohort-years]").forEach(function (el) {
    el.textContent = D.currentCohortYears || "";
  });

  var datesText = D.dates
    ? "Cohort " + D.currentCohort + " runs " + D.dates
    : (D.datesTbaLabel || "");
  document.querySelectorAll("[data-dates-label]").forEach(function (el) {
    el.textContent = datesText;
  });

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* nav: mark the current page */
  var path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav a").forEach(function (a) {
    var href = a.getAttribute("href").split("?")[0];
    if (href === path || (href === "cohorts.html" && path === "cohort.html")) {
      a.setAttribute("aria-current", "page");
    }
  });

  /* marquee: duplicate track for the seamless loop */
  var track = document.querySelector(".marquee__track");
  if (track && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    track.innerHTML += track.innerHTML;
  }

  /* helpers */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function mailtoFor(subject) {
    var email = (D.contacts && D.contacts.james ? D.contacts.james.email : "president@cicpsu.org");
    return "mailto:" + email + "?subject=" + encodeURIComponent(subject);
  }
  function findCohort(num) {
    return (D.cohorts || []).filter(function (c) { return c.num === num; })[0] || null;
  }

  /* lightbox (any page that includes the dialog) */
  var lightbox = document.querySelector("[data-lightbox]");
  function openLightbox(item) {
    if (!lightbox || typeof lightbox.showModal !== "function") {
      window.open("assets/img/" + item.src, "_blank");
      return;
    }
    lightbox.querySelector("img").src = "assets/img/" + item.src;
    lightbox.querySelector("img").alt = item.alt;
    lightbox.querySelector(".lightbox__caption").textContent = item.caption || item.alt;
    var dl = lightbox.querySelector(".lightbox__download");
    if (dl) {
      dl.href = "assets/img/" + item.src;
      dl.setAttribute("download", item.downloadName || item.src);
    }
    lightbox.showModal();
  }
  if (lightbox) {
    var closeBtn = lightbox.querySelector(".lightbox__close");
    if (closeBtn) closeBtn.addEventListener("click", function () { lightbox.close(); });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) lightbox.close();
    });
  }

  /* ================= page: home ================= */

  if (page === "home") {
    var strip = document.querySelector("[data-highlights]");
    var c1 = findCohort(1);
    if (strip && c1 && c1.photos.length) {
      c1.photos.slice(0, 4).forEach(function (p) {
        var a = el("a", "highlight");
        a.href = "cohort.html?c=1";
        var img = el("img");
        img.src = "assets/img/thumbs/" + p.src;
        img.alt = p.alt;
        img.loading = "lazy";
        a.appendChild(img);
        a.appendChild(el("span", "gallery__tag", "Cohort 1 · " + p.label));
        strip.appendChild(a);
      });
    }
  }

  /* ================= page: cohorts ================= */

  if (page === "cohorts") {
    var list = document.querySelector("[data-cohort-list]");
    if (list) {
      (D.cohorts || []).slice().sort(function (a, b) { return b.num - a.num; }).forEach(function (c) {
        var hasMedia = c.photos && c.photos.length > 0;
        var card = el(hasMedia ? "a" : "div", "cohort-card" + (hasMedia ? "" : " cohort-card--empty"));
        if (hasMedia) card.href = "cohort.html?c=" + c.num;

        var media = el("div", "cohort-card__media");
        if (hasMedia) {
          var img = el("img");
          img.src = "assets/img/thumbs/" + c.photos[0].src;
          img.alt = c.photos[0].alt;
          img.loading = "lazy";
          media.appendChild(img);
        } else {
          media.appendChild(el("span", "cohort-card__soon",
            c.num === D.currentCohort ? "This year's cohort" : "Photos coming soon"));
        }
        card.appendChild(media);

        var body = el("div", "cohort-card__body");
        body.appendChild(el("p", "cohort-card__years", c.years));
        body.appendChild(el("h2", "cohort-card__title", "Cohort " + c.num));
        if (c.summary) body.appendChild(el("p", "cohort-card__summary", c.summary));
        if (hasMedia) {
          body.appendChild(el("span", "cohort-card__count",
            c.photos.length + " photos" + (c.video ? " + video" : "") + " →"));
        }
        card.appendChild(body);
        list.appendChild(card);
      });
    }
  }

  /* ================= page: cohort (single) ================= */

  if (page === "cohort") {
    var num = parseInt(new URLSearchParams(location.search).get("c"), 10) || 1;
    var cohort = findCohort(num) || findCohort(1);
    num = cohort.num;

    document.title = "Cohort " + num + " (" + cohort.years + ") — School Clubs Leadership Academy";
    document.querySelectorAll("[data-this-cohort]").forEach(function (n) { n.textContent = String(num); });
    document.querySelectorAll("[data-this-years]").forEach(function (n) { n.textContent = cohort.years; });
    var summaryEl = document.querySelector("[data-this-summary]");
    if (summaryEl) summaryEl.textContent = cohort.summary || "";

    /* video */
    var videoWrap = document.querySelector("[data-cohort-video]");
    if (videoWrap) {
      if (cohort.video) {
        var v = document.createElement("video");
        v.controls = true;
        v.preload = "none";
        v.poster = cohort.video.poster || "";
        v.setAttribute("playsinline", "");
        var s = document.createElement("source");
        s.src = cohort.video.src;
        s.type = "video/mp4";
        v.appendChild(s);
        videoWrap.appendChild(v);
        if (cohort.video.caption) {
          videoWrap.appendChild(el("p", "gallery__video-caption", cohort.video.caption));
        }
      } else {
        videoWrap.remove();
      }
    }

    /* photos with view + download */
    var grid = document.querySelector("[data-cohort-photos]");
    var emptyState = document.querySelector("[data-cohort-empty]");
    if (grid && cohort.photos.length) {
      if (emptyState) emptyState.remove();
      cohort.photos.forEach(function (p) {
        var dlName = "clubs-leadership-academy-" + p.src;
        var fig = el("figure", "photo-card reveal");

        var btn = el("button", "photo-card__view");
        btn.type = "button";
        btn.setAttribute("aria-label", "View photo: " + p.alt);
        var img = el("img");
        img.src = "assets/img/thumbs/" + p.src;
        img.alt = p.alt;
        img.loading = "lazy";
        btn.appendChild(img);
        btn.addEventListener("click", function () {
          openLightbox({ src: p.src, alt: p.alt, caption: "Cohort " + num + " — " + p.alt, downloadName: dlName });
        });
        fig.appendChild(btn);

        var cap = el("figcaption", "photo-card__bar");
        cap.appendChild(el("span", "photo-card__label", p.label));
        var dl = el("a", "photo-card__download", "Download");
        dl.href = "assets/img/" + p.src;
        dl.setAttribute("download", dlName);
        cap.appendChild(dl);
        fig.appendChild(cap);

        grid.appendChild(fig);
      });
    } else if (emptyState) {
      if (grid) grid.remove();
      var note = emptyState.querySelector("p");
      if (note && num === D.currentCohort) {
        note.textContent = "Cohort " + num + " is this year's cohort — photos will appear here as the programme runs.";
      }
    }

    /* prev / next cohort links */
    var nav = document.querySelector("[data-cohort-nav]");
    if (nav) {
      var prev = findCohort(num - 1), next = findCohort(num + 1);
      if (prev && prev.photos.length) {
        var pa = el("a", "btn btn--ghost", "← Cohort " + prev.num);
        pa.href = "cohort.html?c=" + prev.num;
        nav.appendChild(pa);
      }
      if (next && next.photos.length) {
        var na = el("a", "btn btn--ghost", "Cohort " + next.num + " →");
        na.href = "cohort.html?c=" + next.num;
        nav.appendChild(na);
      }
      if (!nav.children.length) nav.remove();
    }
  }

  /* ================= page: apply ================= */

  if (page === "apply") {
    var rolesWrap = document.querySelector("[data-roles]");
    if (rolesWrap && D.apply) {
      Object.keys(D.apply).forEach(function (key) {
        var role = D.apply[key];
        var live = typeof role.url === "string" && role.url.length > 0;

        var card = el("article", "role");
        card.appendChild(el("h2", "role__title", role.title));
        card.appendChild(el("p", "role__blurb", role.blurb));

        var actions = el("div", "role__actions");
        if (live) {
          var a = el("a", "btn btn--primary", "Apply as " + role.title.toLowerCase());
          a.href = role.url;
          a.target = "_blank";
          a.rel = "noopener";
          actions.appendChild(a);
        } else {
          actions.appendChild(el("span", "role__soon", "Applications opening soon"));
          var m = el("a", "btn btn--dark", "Express interest by email");
          m.href = mailtoFor("Applying as " + role.title + " — Cohort " + D.currentCohort +
            " Schools Clubs Leadership Academy");
          actions.appendChild(m);
        }
        card.appendChild(actions);
        rolesWrap.appendChild(card);
      });
    }
  }

  /* ================= page: sponsors ================= */

  if (page === "sponsors") {
    var spList = document.querySelector("[data-sponsor-list]");
    if (spList && Array.isArray(D.sponsors) && D.sponsors.length) {
      D.sponsors.forEach(function (s) {
        var row = el("li", "sponsor");
        if (s.logo) {
          var img = el("img");
          img.src = s.logo;
          img.alt = s.name + " logo";
          row.appendChild(img);
        }
        var txt = el("div");
        txt.appendChild(el("strong", null, s.name));
        if (s.note) txt.appendChild(el("span", "sponsor__note", s.note));
        row.appendChild(txt);
        spList.appendChild(row);
      });
    }
  }

  /* ================= page: content ================= */

  if (page === "content") {
    var modsWrap = document.querySelector("[data-content-modules]");
    if (modsWrap && Array.isArray(D.modules)) {
      D.modules.forEach(function (m, i) {
        var colors = ["red", "yellow", "green", "blue"];
        var sec = el("section", "syllabus reveal");
        sec.id = "module-" + (i + 1);

        var head = el("header", "syllabus__head");
        var numSpan = el("span", "module__num", (i + 1 < 10 ? "0" : "") + (i + 1));
        numSpan.setAttribute("data-c", colors[i % colors.length]);
        head.appendChild(numSpan);
        var hgroup = el("div");
        hgroup.appendChild(el("h2", "syllabus__name", m.name));
        hgroup.appendChild(el("p", "syllabus__tagline", m.tagline));
        head.appendChild(hgroup);
        sec.appendChild(head);

        if (m.points && m.points.length) {
          var ul = el("ul", "syllabus__points");
          m.points.forEach(function (pt) { ul.appendChild(el("li", null, pt)); });
          sec.appendChild(ul);
        } else {
          sec.appendChild(el("p", "syllabus__pending",
            "Key points and session materials for this module will be posted here as the cohort runs."));
        }
        modsWrap.appendChild(sec);
      });
    }
  }

  /* ================= scroll reveal (all pages) ================= */

  var revealables = document.querySelectorAll(
    ".programme__statement, .programme__facts li, .module, .person, .schools__col, " +
    ".highlight, .cohort-card, .role, .gallery__video, .photo-card, .syllabus, .sponsor"
  );
  revealables.forEach(function (n) { n.classList.add("reveal"); });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (n) { io.observe(n); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (n) { n.classList.add("is-visible"); });
  }
})();
