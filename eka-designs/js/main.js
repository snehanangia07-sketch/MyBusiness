/* ==========================================================================
   Eka designs — site behaviour
   Vanilla JavaScript, no libraries.

   Everything here is an enhancement. With JavaScript switched off the nav
   links still work, every page still reads top to bottom, and the enquiry
   form still submits normally.
   ========================================================================== */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(sel, scope) {
    return (scope || document).querySelector(sel);
  }

  function $$(sel, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(sel));
  }

  /* ------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------ */

  function initNav() {
    var toggle = $(".nav-toggle");
    var nav = $("#site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.setAttribute("data-open", String(open));
      $(".nav-toggle__text", toggle).textContent = open ? "Close" : "Menu";
    }

    setOpen(false);

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Close on escape, and on any nav link tap
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
  }

  /* ------------------------------------------------------------------
     Signature: the bead rail
     One bead per section, threaded down the page. Built from whatever
     sections the page actually has, so it never lies about the structure.
     ------------------------------------------------------------------ */

  var RAIL_COLOURS = ["#f6afc4", "#ee4c93", "#f8cfc2", "#c8134b", "#f0cd8a", "#f08cab"];

  function initRail() {
    var rail = $(".rail");
    var sections = $$("[data-section]");
    if (!rail || sections.length < 3) {
      if (rail) rail.remove();
      return;
    }

    var list = document.createElement("ol");

    sections.forEach(function (section, i) {
      if (!section.id) section.id = "section-" + (i + 1);
      var label = section.getAttribute("data-section");

      var li = document.createElement("li");

      var btn = document.createElement("button");
      btn.type = "button";
      btn.style.setProperty("--bead", RAIL_COLOURS[i % RAIL_COLOURS.length]);
      btn.setAttribute("aria-label", "Go to " + label);
      btn.addEventListener("click", function () {
        section.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start"
        });
      });

      var tag = document.createElement("span");
      tag.className = "rail__label";
      tag.setAttribute("aria-hidden", "true");
      tag.textContent = label;

      li.appendChild(btn);
      li.appendChild(tag);
      list.appendChild(li);
      section._railBead = btn;
    });

    rail.appendChild(list);

    if (!("IntersectionObserver" in window)) return;

    var seen = new Map();
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          seen.set(entry.target, entry.intersectionRatio);
        });

        var best = null;
        var bestRatio = 0;
        seen.forEach(function (ratio, el) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            best = el;
          }
        });

        sections.forEach(function (s) {
          if (s._railBead) {
            s._railBead.setAttribute("aria-current", String(s === best && bestRatio > 0));
          }
        });
      },
      { threshold: [0, 0.15, 0.35, 0.6, 0.9] }
    );

    sections.forEach(function (s) {
      io.observe(s);
    });
  }

  /* ------------------------------------------------------------------
     Circular bead strands
     Drawn in CSS rather than photographed, because only one photograph of
     the real product exists. Decorative only — every card's real content
     is in the HTML.
     ------------------------------------------------------------------ */

  function buildStrand(el) {
    var count = parseInt(el.getAttribute("data-beads"), 10) || 26;
    el.style.setProperty("--n", count);
    el.setAttribute("aria-hidden", "true");

    // Size the beads so they sit flush around the circle: alternating large
    // and 0.6x-small beads across a circumference of 2*pi*37cqw. More beads
    // therefore means smaller beads, exactly as on the real bracelets.
    // circumference 2*pi*37 = 232.5cqw; each large+small pair spans 1.6L, so
    // L = 232.5 / (0.8 * n). Rounded up a touch so the beads just touch.
    el.style.setProperty("--bw-base", (295 / count).toFixed(2) + "cqw");

    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var bead = document.createElement("span");
      bead.className = "strand-bead";
      bead.style.setProperty("--i", i);
      frag.appendChild(bead);
    }
    el.appendChild(frag);
  }

  function initStrands() {
    $$(".strand").forEach(buildStrand);
  }

  /* ------------------------------------------------------------------
     Colourway picker
     An enquiry aid, not a stock list: it builds a colourway you can send
     to the maker.
     ------------------------------------------------------------------ */

  function initPicker() {
    var picker = $(".picker");
    if (!picker) return;

    var stage = $(".picker__stage .strand", picker);
    var nameOut = $("[data-picker-name]", picker);
    var askLink = $("[data-picker-ask]", picker);
    var swatches = $$(".swatch", picker);
    if (!stage || !swatches.length) return;

    function choose(btn) {
      swatches.forEach(function (s) {
        s.setAttribute("aria-pressed", String(s === btn));
      });
      stage.style.setProperty("--c1", btn.getAttribute("data-c1"));
      stage.style.setProperty("--c2", btn.getAttribute("data-c2"));

      var name = btn.getAttribute("data-name");
      if (nameOut) nameOut.textContent = name;
      if (askLink) {
        askLink.href = "contact.html?piece=" + encodeURIComponent(name + " colourway");
      }
    }

    swatches.forEach(function (btn) {
      btn.addEventListener("click", function () {
        choose(btn);
      });
    });

    choose(swatches[0]);
  }

  /* ------------------------------------------------------------------
     Testimonial slider
     ------------------------------------------------------------------ */

  function initQuotes() {
    var root = $(".quotes");
    if (!root) return;

    var slides = $$(".quote", root);
    var dotWrap = $(".quotes__dots", root);
    if (slides.length < 2 || !dotWrap) return;

    var index = 0;
    var timer = null;

    var dots = slides.map(function (_, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "quotes__dot";
      dot.setAttribute("aria-label", "Show review " + (i + 1) + " of " + slides.length);
      dot.addEventListener("click", function () {
        show(i);
        stop();
      });
      dotWrap.appendChild(dot);
      return dot;
    });

    function show(next) {
      index = (next + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        s.setAttribute("data-active", String(i === index));
      });
      dots.forEach(function (d, i) {
        d.setAttribute("aria-current", String(i === index));
      });
    }

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function start() {
      if (reduceMotion) return;
      stop();
      timer = setInterval(function () {
        show(index + 1);
      }, 6500);
    }

    $$("[data-quote-step]", root).forEach(function (btn) {
      btn.addEventListener("click", function () {
        show(index + parseInt(btn.getAttribute("data-quote-step"), 10));
        stop();
      });
    });

    root.addEventListener("mouseenter", stop);
    root.addEventListener("focusin", stop);
    root.addEventListener("mouseleave", start);

    show(0);
    start();
  }

  /* ------------------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------------------ */

  function initReveal() {
    var items = $$(".reveal");
    if (!items.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.setAttribute("data-shown", "true");
      });
      return;
    }

    var io = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var delay = parseInt(el.getAttribute("data-delay"), 10) || 0;
          setTimeout(function () {
            el.setAttribute("data-shown", "true");
          }, delay);
          observer.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );

    items.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     Enquiry form
     ------------------------------------------------------------------ */

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validateField(input) {
    var wrap = input.closest(".field");
    var out = wrap ? $(".error", wrap) : null;
    var value = input.value.trim();
    var message = "";

    if (input.required && !value) {
      message = input.getAttribute("data-required-msg") || "This one is needed.";
    } else if (value && input.type === "email" && !EMAIL_RE.test(value)) {
      message = "Check the email address — it needs an @ and a domain.";
    } else if (value && input.name === "phone" && value.replace(/\D/g, "").length < 10) {
      message = "A phone number needs at least 10 digits.";
    } else if (input.name === "message" && value && value.length < 10) {
      message = "Tell us a little more — at least 10 characters.";
    }

    input.setAttribute("aria-invalid", String(Boolean(message)));
    if (out) out.textContent = message;
    return !message;
  }

  function initForm() {
    var form = $(".form");
    if (!form) return;

    var status = $(".form__status", form);
    var fields = $$("input, select, textarea", form).filter(function (el) {
      return el.type !== "hidden" && el.name !== "_gotcha";
    });

    fields.forEach(function (input) {
      input.addEventListener("blur", function () {
        validateField(input);
      });
      input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true") validateField(input);
      });
    });

    // Pre-fill which piece the visitor was looking at, when they arrived from
    // a collection card.
    var piece = new URLSearchParams(window.location.search).get("piece");
    if (piece) {
      var msg = $('[name="message"]', form);
      var subject = $('[name="interest"]', form);
      if (subject) {
        var match = Array.prototype.find.call(subject.options, function (o) {
          return o.value.toLowerCase() === piece.toLowerCase();
        });
        subject.value = match ? match.value : "Something else";
      }
      if (msg && !msg.value) {
        msg.value = "Hi! I'd like to ask about the " + piece + ". ";
      }
    }

    function say(state, text) {
      if (!status) return;
      status.setAttribute("data-state", state);
      status.textContent = text;
    }

    form.addEventListener("submit", function (e) {
      var ok = fields.map(validateField).every(Boolean);

      if (!ok) {
        e.preventDefault();
        say("error", "Some details need another look — see the notes above.");
        var firstBad = fields.find(function (f) {
          return f.getAttribute("aria-invalid") === "true";
        });
        if (firstBad) firstBad.focus();
        return;
      }

      var action = form.getAttribute("action") || "";

      // The Formspree endpoint has not been filled in yet. Say so plainly
      // rather than pretending the message was sent.
      if (action.indexOf("YOUR_FORM_ID") !== -1) {
        e.preventDefault();
        say(
          "error",
          "This form is not connected yet. Add your Formspree endpoint to the form's action attribute, then it will deliver straight to the inbox."
        );
        return;
      }

      e.preventDefault();
      var btn = $('button[type="submit"]', form);
      if (btn) {
        btn.disabled = true;
        btn.textContent = "Sending…";
      }
      say("ok", "Sending your enquiry…");

      fetch(action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (res) {
          if (!res.ok) throw new Error("Request failed");
          form.reset();
          say("ok", "Thank you — your enquiry is in. Sneha replies within a day.");
        })
        .catch(function () {
          say(
            "error",
            "That did not go through. Please message us on WhatsApp instead — the button is just below."
          );
        })
        .finally(function () {
          if (btn) {
            btn.disabled = false;
            btn.textContent = "Send enquiry";
          }
        });
    });
  }

  /* ------------------------------------------------------------------
     Odds and ends
     ------------------------------------------------------------------ */

  function initYear() {
    $$("[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function init() {
    initNav();
    initStrands();
    initRail();
    initPicker();
    initQuotes();
    initReveal();
    initForm();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
