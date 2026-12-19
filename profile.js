(function () {
  var EMAIL = "ram.suryawanshi@example.com";
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  var toast = document.getElementById("toast");
  var toastTimer;

  function syncToggle() {
    var dark = root.dataset.theme === "dark";
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }

  function setTheme(theme) {
    root.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (e) {}
    syncToggle();
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2200);
  }

  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(area);
    return ok;
  }

  function copyEmail() {
    var done = function (ok) {
      showToast(ok ? "Email copied" : "Copy failed. Email: " + EMAIL);
      if (ok) {
        var btn = document.getElementById("copyEmail");
        btn.classList.remove("copied");
        void btn.offsetWidth;
        btn.classList.add("copied");
      }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EMAIL).then(function () { done(true); }, function () { done(legacyCopy(EMAIL)); });
    } else {
      done(legacyCopy(EMAIL));
    }
  }

  function saveContact() {
    var vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "FN:Ram Suryawanshi",
      "N:Suryawanshi;Ram;;;",
      "TITLE:Full Stack Developer",
      "EMAIL:" + EMAIL,
      "END:VCARD"
    ].join("\r\n");
    var url = URL.createObjectURL(new Blob([vcard], { type: "text/vcard" }));
    var link = document.createElement("a");
    link.href = url;
    link.download = "ram-suryawanshi.vcf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("Contact saved");
  }

  toggle.addEventListener("click", function () {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });
  document.getElementById("copyEmail").addEventListener("click", copyEmail);
  document.getElementById("saveContact").addEventListener("click", saveContact);

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
    var stored;
    try { stored = localStorage.getItem("theme"); } catch (err) {}
    if (!stored) { root.dataset.theme = e.matches ? "dark" : "light"; syncToggle(); }
  });

  syncToggle();

  var topbar = document.querySelector(".topbar");
  var menuBtn = document.getElementById("menuBtn");
  function setMenu(open) {
    topbar.dataset.open = String(open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", function () { setMenu(topbar.dataset.open !== "true"); });
  document.getElementById("menu").addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("click", function (e) {
    if (!topbar.contains(e.target)) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && topbar.dataset.open === "true") { setMenu(false); menuBtn.focus(); }
  });
  window.matchMedia("(min-width: 48rem)").addEventListener("change", function (e) {
    if (e.matches) setMenu(false);
  });

  var links = document.getElementById("navLinks");
  var pill = document.getElementById("navPill");
  var anchors = Array.prototype.slice.call(links.querySelectorAll("a"));
  var sections = anchors.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  var desktopMq = window.matchMedia("(min-width: 48rem)");
  var current = anchors[0];

  function movePill(a) {
    if (!desktopMq.matches || !a) return;
    pill.style.setProperty("--x", a.offsetLeft + "px");
    pill.style.setProperty("--w", a.offsetWidth + "px");
    pill.style.setProperty("--o", "1");
  }
  function setActive(a) {
    current = a;
    anchors.forEach(function (x) {
      x.classList.toggle("active", x === a);
      if (x === a) x.setAttribute("aria-current", "true"); else x.removeAttribute("aria-current");
    });
    movePill(a);
  }
  anchors.forEach(function (a) {
    a.addEventListener("mouseenter", function () { movePill(a); });
    a.addEventListener("focus", function () { movePill(a); });
    a.addEventListener("click", function () { setActive(a); });
  });
  links.addEventListener("mouseleave", function () { movePill(current); });
  links.addEventListener("focusout", function () { movePill(current); });
  desktopMq.addEventListener("change", function () { movePill(current); });
  window.addEventListener("resize", function () { movePill(current); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { movePill(current); });

  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    topbar.classList.toggle("scrolled", y > 8);
    topbar.style.setProperty("--p", max > 0 ? Math.min(y / max, 1).toFixed(3) : "0");
    if (y > 8) {
      var line = window.innerHeight * .35, idx = 0;
      sections.forEach(function (el, i) { if (el.getBoundingClientRect().top <= line) idx = i; });
      if (max - y < 4) idx = sections.length - 1;
      if (anchors[idx] !== current) setActive(anchors[idx]);
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });

  setActive(anchors[0]);
  onScroll();

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var chipList = document.getElementById("chipList");
  if (!reduceMotion) {
    var clone = chipList.cloneNode(true);
    clone.removeAttribute("id");
    clone.setAttribute("aria-hidden", "true");
    document.getElementById("marqueeTrack").appendChild(clone);
  }

  function countUp(el) {
    var to = Number(el.dataset.to);
    var start = performance.now();
    var duration = 1100;
    var delay = 450;
    function tick(now) {
      var t = Math.min(Math.max((now - start - delay) / duration, 0), 1);
      el.textContent = Math.round((1 - Math.pow(1 - t, 3)) * to) + "%";
      if (t < 1) requestAnimationFrame(tick);
    }
    el.textContent = "0%";
    requestAnimationFrame(tick);
  }
  if (!reduceMotion) document.querySelectorAll(".pct").forEach(countUp);

  var card = document.querySelector(".card");
  var canTilt = !reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (canTilt) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5;
      var y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = "perspective(1200px) rotateY(" + (x * 4) + "deg) rotateX(" + (-y * 4) + "deg)";
    });
    card.addEventListener("pointerleave", function () { card.style.transform = ""; });
  }

  var rabbit = document.getElementById("rabbit");
  var canRabbit = !reduceMotion;
  if (canRabbit) {
    var GAP = 38;
    var cx = 0, cy = 0, rx = 0, ry = 0, placed = false, running = false;

    function frame() {
      var dx = cx - rx, dy = cy - ry;
      var dist = Math.hypot(dx, dy);
      var moving = dist > GAP + 1;
      if (moving) {
        var step = Math.min((dist - GAP) * .1, 20);
        rx += dx / dist * step;
        ry += dy / dist * step;
        if (Math.abs(dx) > 4) rabbit.style.setProperty("--flip", dx > 0 ? "1" : "-1");
      }
      rabbit.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
      rabbit.classList.toggle("walking", moving);
      if (moving) requestAnimationFrame(frame); else running = false;
    }

    function follow(e) {
      cx = e.clientX; cy = e.clientY;
      if (!placed) { rx = cx - 90; ry = cy + 40; placed = true; }
      rabbit.classList.add("on");
      if (!running) { running = true; requestAnimationFrame(frame); }
    }

    document.addEventListener("pointermove", follow);
    document.addEventListener("pointerdown", function (e) {
      follow(e);
      if (e.pointerType !== "mouse") return;
      var art = rabbit.querySelector("svg");
      art.classList.remove("jump");
      void art.getBoundingClientRect();
      art.classList.add("jump");
    });
    document.documentElement.addEventListener("pointerleave", function (e) {
      if (e.pointerType === "mouse") rabbit.classList.remove("on");
    });
  }
})();
