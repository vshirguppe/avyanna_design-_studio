/* ============================================================
   AVYANNA — STORY PHOTOS  ("One project", "Avyanna", "How we design")
   Load order: after js/about-story.js (wired in about.html and about3.html).

   >>> EDIT YOUR PHOTO PATHS IN THE BOX BELOW ONLY. <<<

   • Paths are relative to this page (about.html / about3.html). Drop new photos
     into the  resize/  folder and reference them like:
         "resize/my-new-project.jpg"
     Spaces in file names are fine — no %20 needed.
   • side: "left"  = photo sits LEFT  of that section's text
     side: "right" = photo sits RIGHT of that section's text
   • To show TWO photos in one section, use a list:
         src: ["resize/img-39 (Custom).jpg", "resize/img-40 (Custom).jpg"]
   • src: ""  hides that section's photo (text stays centred).
   ============================================================ */
var AV_STORY_IMAGES = {
  c3: { side: "left",  src: "resize/img-7 (Custom).jpg",  alt: "Contemporary interior designed by Avyanna for a shared project" },
  c4: { side: "right", src: "resize/img-49 (Custom).jpg", alt: "Warm, elegant residential interior by Avyanna Design Studio" },
  c5: { side: "left",  src: "resize/img-45 (Custom).jpg", alt: "Earthy textures and natural light in an Avyanna interior" }
};
/* ============================================================
   Layout engine — no need to edit below this line.
   ============================================================ */
(function () {
  var cfg = window.AV_STORY_IMAGES || {}, items = [], busy = false;
  var MIN_SCREEN = 960;    // below this width photos stack under the text
  var MAX_W = 420;         // max photo group width (px) on desktop
  var EDGE = 48;           // min inset of a photo from the outer page edge
  var GAP_TEXT = 40;       // gap between text and photo
  var GAP_LINE = 75;       // gap between timeline line and photo

  function pageX(el) { var x = 0; while (el) { x += el.offsetLeft || 0; el = el.offsetParent; } return x; }

  function bounds(journey) {
    var jx = pageX(journey), jw = journey.offsetWidth;
    var b = { jx: jx, jw: jw, center: jx + jw / 2, L: jx + jw * 0.216, R: jx + jw * 0.778 };
    try {                                   // use the real drawn lines when available
      var svg = document.getElementById('avTrail'), pa = document.getElementById('avPa'), pb = document.getElementById('avPb');
      var ba = pa.getBBox(), bb = pb.getBBox(), sx = svg.getBoundingClientRect().left + (window.pageXOffset || 0);
      if (ba.width > 0 && bb.width > 0 && (bb.x + bb.width - ba.x) > 300) { b.L = sx + ba.x; b.R = sx + bb.x + bb.width; }
    } catch (e) {}
    return b;
  }

  function setInline(it) {
    var box = it.box;
    box.classList.remove('is-side'); box.classList.add('is-inline');
    box.style.left = box.style.top = box.style.width = '';
    it.art.style.minHeight = '';
  }

  function place(it, journey) {
    var box = it.box, art = it.art;
    var before = box.className + box.style.cssText + art.style.minHeight;
    var vw = document.documentElement.clientWidth, ov = getComputedStyle(art).overflow;
    if (vw < MIN_SCREEN || !journey || ov === 'hidden' || ov === 'clip' || !it.figs.length) { setInline(it); }
    else {
      var b = bounds(journey), ax = pageX(art);
      var edge = Math.min(EDGE, b.jw * 0.028), gapLine = Math.min(GAP_LINE, b.jw * 0.05);
      var h2 = art.querySelector('h2'), p = art.querySelector('p');
      var textL = Math.min(pageX(h2), pageX(p));
      var textR = Math.max(pageX(h2) + h2.offsetWidth, pageX(p) + p.offsetWidth);
      var early = (it.ch === 'c1' || it.ch === 'c2');   // chapters beside the twin lines
      var xs, xe;
      if (it.side === 'left') {
        // photo left of the nearest timeline line, clear of the text
        var lx = early ? b.L : b.center;
        xe = Math.min(lx - gapLine, textL - GAP_TEXT);
        xs = Math.max(b.jx + edge, xe - MAX_W);
      } else {
        // photo right of the nearest timeline line, clear of the text
        var rx = early ? b.R : b.center;
        xs = Math.max(rx + gapLine, textR + GAP_TEXT);
        xe = Math.min(b.jx + b.jw - edge, xs + MAX_W);
      }
      var w = xe - xs;
      if (w < 150) { setInline(it); }
      else {
        box.classList.remove('is-inline'); box.classList.add('is-side');
        box.style.width = Math.round(w) + 'px';
        box.style.left = Math.round(xs - ax) + 'px';
        var bh = box.offsetHeight;                            // group height (widest photo)
        var th = p.offsetTop + p.offsetHeight - h2.offsetTop; // text block height
        var top = Math.round(h2.offsetTop + (th - bh) / 2);
        if (top < 0) top = 0;
        box.style.top = top + 'px';                           // centre photo group against the text
        art.style.minHeight = '';
        var nat = art.offsetHeight;
        art.style.minHeight = Math.round(Math.max(nat, top + bh)) + 'px';
      }
    }
    return before !== box.className + box.style.cssText + art.style.minHeight;
  }

  function layout() {
    if (busy) return;
    var journey = document.getElementById('avJourney'), changed = false;
    items.forEach(function (it) { if (place(it, journey)) changed = true; });
    if (changed) { busy = true; window.dispatchEvent(new Event('resize')); busy = false; }
  }

  Object.keys(cfg).forEach(function (k) {
    var c = cfg[k], box = document.querySelector('.av-imgs[data-ch="' + k + '"]');
    if (!box) return;
    var srcs = !c || !c.src ? [] : (Array.isArray(c.src) ? c.src : [c.src]);
    srcs = srcs.filter(Boolean);
    if (!srcs.length) { box.remove(); return; }
    var art = box.parentNode;
    if (getComputedStyle(art).position === 'static') art.style.position = 'relative';
    var it = { ch: k, box: box, art: art, figs: [], side: c.side === 'left' ? 'left' : 'right' };
    items.push(it);
    srcs.forEach(function (src, i) {
      var fig = document.createElement('figure'), img = new Image();
      fig.className = 'av-img' + (i ? ' av-img-' + (i + 1) : '');
      img.alt = (c.alt || '') + (i ? ' — photo ' + (i + 1) : '');
      img.decoding = 'async';
      fig.appendChild(img); box.appendChild(fig);
      it.figs.push(fig);
      img.onload = function () { fig.classList.add('is-loaded'); };
      img.onerror = function () {          // bad path: drop just that photo, keep the layout alive
        console.warn('AV_STORY_IMAGES: image not found ->', src);
        fig.remove();
        it.figs = it.figs.filter(function (x) { return x !== fig; });
        if (!it.figs.length) { items = items.filter(function (x) { return x !== it; }); box.remove(); }
        layout();
      };
      img.src = src;
    });
  });

  layout();
  [0, 300, 900, 2000, 4000].forEach(function (t) { setTimeout(layout, t); });
  window.addEventListener('load', layout);
  window.addEventListener('resize', layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
})();
