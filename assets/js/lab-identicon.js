// GitHub-style identicons for members without a photo or GitHub account.
// Replaces the initial in <div data-identicon="name"> with a symmetric 5x5 pattern derived from the name.
(function () {
  function fnv1a(str, seed) {
    var h = seed >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function identicon(name) {
    // re-roll sparse patterns (fewer than 5 of the 15 cells set) so every identicon is readable
    var bits = 0;
    for (var seed = 2166136261, tries = 0; tries < 8; tries++, seed = (seed + 0x9e3779b9) >>> 0) {
      bits = fnv1a(name, seed) & 0x7fff;
      var n = 0;
      for (var b = bits; b; b >>>= 1) n += b & 1;
      if (n >= 5 && n <= 12) break;
    }
    var hue = fnv1a(name, 374761393) % 360;
    var color = "hsl(" + hue + ", 55%, 52%)";
    var cell = 70; // 5 cells + half-cell margin on each side = 420 viewBox
    var rects = "";
    for (var y = 0; y < 5; y++) {
      for (var x = 0; x < 3; x++) {
        if ((bits >>> (y * 3 + x)) & 1) {
          [x, 4 - x].forEach(function (cx, k) {
            if (k === 1 && cx === x) return; // middle column drawn once
            rects += '<rect x="' + (35 + cx * cell) + '" y="' + (35 + y * cell) + '" width="' + cell + '" height="' + cell + '"/>';
          });
        }
      }
    }
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 420" role="img" aria-hidden="true">' +
      '<rect width="420" height="420" fill="#f0f0f0"/><g shape-rendering="crispEdges" fill="' +
      color +
      '">' +
      rects +
      "</g></svg>"
    );
  }

  document.querySelectorAll("[data-identicon]").forEach(function (el) {
    el.innerHTML = identicon(el.getAttribute("data-identicon") || "");
    el.classList.add("is-identicon");
  });
})();
