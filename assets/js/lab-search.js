// Hero search box on the home pages.
// - Cycles example queries as the placeholder while the box is idle.
// - On submit, opens the site search (al_search / ninja-keys) with the typed query filled in.
(function () {
  var form = document.querySelector(".lab-search");
  if (!form) return;
  var input = form.querySelector(".lab-search-input");
  var queries = (form.getAttribute("data-queries") || "").split("|").filter(Boolean);

  function idle() {
    return document.activeElement !== input && !input.value;
  }

  // Typing animation in the placeholder
  if (queries.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var qi = 0;
    var ci = queries[0].length;
    var deleting = true;
    var tick = function () {
      if (!idle()) {
        input.placeholder = queries[qi];
        return setTimeout(tick, 600);
      }
      if (deleting) {
        ci--;
        if (ci <= 0) {
          deleting = false;
          qi = (qi + 1) % queries.length;
        }
      } else {
        ci++;
        if (ci >= queries[qi].length) {
          deleting = true;
          input.placeholder = queries[qi];
          return setTimeout(tick, 2200);
        }
      }
      input.placeholder = queries[qi].slice(0, Math.max(ci, 0));
      setTimeout(tick, deleting ? 30 : 70);
    };
    setTimeout(tick, 2600);
  }

  // Fill the query into ninja-keys' search field (it lives in nested shadow roots)
  function prefill(q) {
    var tries = 0;
    (function set() {
      var nk = document.querySelector("ninja-keys");
      var header = nk && nk.shadowRoot && nk.shadowRoot.querySelector("ninja-header");
      var field = header && header.shadowRoot && header.shadowRoot.querySelector("input");
      if (field) {
        field.value = q;
        field.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
        field.focus();
      } else if (tries++ < 30) {
        setTimeout(set, 40);
      }
    })();
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var q = input.value.trim();
    input.blur();
    // Wait until the Enter key that submitted the form is released; otherwise the same
    // key event reaches the search dialog and immediately selects its first result.
    setTimeout(function () {
      if (typeof window.labSearchMerge === "function") window.labSearchMerge();
      if (typeof window.openSearchModal === "function") {
        window.openSearchModal();
      } else {
        var toggle = document.getElementById("search-toggle");
        if (toggle) toggle.click();
      }
      if (q) setTimeout(prefill.bind(null, q), 60);
    }, 200);
  });
})();
