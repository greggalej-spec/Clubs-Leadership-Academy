/* Renders the data-driven parts of the page from window.SITE_DATA.
   Routine content updates happen in data/site-data.js, not here. */
(function () {
  var D = window.SITE_DATA || {};

  /* ---------- cohort years ---------- */
  document.querySelectorAll("[data-cohort-years]").forEach(function (el) {
    el.textContent = D.cohortYears || "";
  });

  /* ---------- dates label ---------- */
  var datesText = D.dates ? "Cohort " + D.cohort + " runs " + D.dates : (D.datesTbaLabel || "");
  document.querySelectorAll("[data-dates-label]").forEach(function (el) {
    el.textContent = datesText;
  });

  /* ---------- apply CTA state ---------- */
  var applyLive = typeof D.applicationUrl === "string" && D.applicationUrl.length > 0;

  var note = document.querySelector("[data-apply-note]");
  if (note) {
    note.textContent = applyLive
      ? "Applications for Cohort " + D.cohort + " are open. The programme is free — all it costs is your commitment to attend every session."
      : "Applications for Cohort " + D.cohort + " open soon. The programme is free — all it costs is your commitment to attend every session. Register your interest by email and we'll let you know the moment the form is live.";
  }

  var actions = document.querySelector("[data-apply-actions]");
  if (actions) {
    if (applyLive) {
      var a = document.createElement("a");
      a.className = "btn btn--gold";
      a.href = D.applicationUrl;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "Complete the application form";
      actions.appendChild(a);
    } else {
      var soon = document.createElement("span");
      soon.className = "btn btn--soon";
      soon.textContent = "Applications opening soon";
      actions.appendChild(soon);

      var mail = document.createElement("a");
      mail.className = "btn btn--gold";
      mail.href = "mailto:" + (D.contacts && D.contacts.james ? D.contacts.james.email : "president@cicpsu.org") +
        "?subject=" + encodeURIComponent("Interest in Cohort " + D.cohort + " — Schools Clubs Leadership Academy");
      mail.textContent = "Register interest by email";
      actions.appendChild(mail);
    }
  }

  /* Header/hero Apply buttons: link out when live, else scroll to #apply */
  if (applyLive) {
    document.querySelectorAll("[data-apply-cta]").forEach(function (el) {
      el.href = D.applicationUrl;
      el.target = "_blank";
      el.rel = "noopener";
    });
  }

  /* ---------- gallery ---------- */
  var grid = document.querySelector("[data-gallery]");
  var lightbox = document.querySelector("[data-lightbox]");
  if (grid && Array.isArray(D.gallery)) {
    D.gallery.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery__item reveal";
      btn.setAttribute("aria-label", "View photo: " + item.alt);

      var img = document.createElement("img");
      img.src = "assets/img/thumbs/" + item.src;
      img.alt = item.alt;
      img.loading = "lazy";
      btn.appendChild(img);

      var tag = document.createElement("span");
      tag.className = "gallery__tag";
      tag.textContent = "Cohort " + item.cohort + " · " + item.label;
      btn.appendChild(tag);

      btn.addEventListener("click", function () {
        if (!lightbox || typeof lightbox.showModal !== "function") {
          window.open("assets/img/" + item.src, "_blank");
          return;
        }
        lightbox.querySelector("img").src = "assets/img/" + item.src;
        lightbox.querySelector("img").alt = item.alt;
        lightbox.querySelector(".lightbox__caption").textContent =
          "Cohort " + item.cohort + " — " + item.alt;
        lightbox.showModal();
      });

      grid.appendChild(btn);
    });
  }

  if (lightbox) {
    lightbox.querySelector(".lightbox__close").addEventListener("click", function () {
      lightbox.close();
    });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) lightbox.close();
    });
  }

  /* ---------- marquee: duplicate track for the seamless loop ---------- */
  var track = document.querySelector(".marquee__track");
  if (track && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    track.innerHTML += track.innerHTML;
  }

  /* ---------- scroll reveal ---------- */
  var revealables = document.querySelectorAll(
    ".programme__statement, .programme__facts li, .module, .gallery__video, .person, .schools__col"
  );
  revealables.forEach(function (el) { el.classList.add("reveal"); });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
