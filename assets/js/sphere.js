/* Spinning photo sphere built with CSS 3D transforms. Drag to spin, click a photo to open it. */
(function () {
  var S = window.SITE || {};
  var v = document.getElementById("hero-video");
  if (v && S.hero) {
    if (S.hero.poster) v.poster = S.hero.poster;
    if (S.hero.video) { v.src = S.hero.video; v.play && v.play().catch(function () {}); }
  }
  var images = (S.sphere && S.sphere.images) || [];
  var stage = document.querySelector(".sphere-stage");
  if (!stage || !images.length) return;

  var ball = document.createElement("div");
  ball.className = "sphere";
  stage.appendChild(ball);

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var tiles = [];

  function layout() {
    ball.innerHTML = "";
    tiles = [];
    var size = stage.clientWidth;           // stage is square
    var R = size / 2;
    var rows = 11;                           // latitude rings, pole to pole
    var latStep = 180 / (rows + 1);
    var tileH = (Math.PI * R) / (rows + 1) * 0.82;
    var n = 0;
    for (var r = 1; r <= rows; r++) {
      var lat = -90 + r * latStep;
      var ringR = R * Math.cos((lat * Math.PI) / 180);
      var count = Math.max(4, Math.round((2 * Math.PI * ringR) / (tileH * 1.08)));
      var tileW = ((2 * Math.PI * ringR) / count) * 0.86;
      for (var i = 0; i < count; i++) {
        var lon = (360 / count) * i + (r % 2 ? 0 : 180 / count);
        var src = images[n % images.length];
        var t = document.createElement("button");
        t.className = "tile";
        t.style.width = tileW + "px";
        t.style.height = tileH + "px";
        t.style.marginLeft = -tileW / 2 + "px";
        t.style.marginTop = -tileH / 2 + "px";
        t.style.transform = "rotateY(" + lon + "deg) rotateX(" + -lat + "deg) translateZ(" + R + "px)";
        t.dataset.idx = n % images.length;
        t.setAttribute("aria-label", "Open photo");
        t.innerHTML = '<img src="' + window.esc(src) + '" alt="" loading="lazy" draggable="false">';
        ball.appendChild(t);
        tiles.push(t);
        n++;
      }
    }
  }

  /* rotation + drag with a little inertia */
  var rotY = 0, rotX = -8, velY = reduced ? 0 : 0.12, velX = 0;
  var baseVel = reduced ? 0 : 0.12;
  var dragging = false, moved = 0, lastX = 0, lastY = 0;

  function frame() {
    if (!dragging) {
      rotY += velY;
      rotX += velX;
      velY += (baseVel - velY) * 0.02;   // ease back to the idle spin
      velX *= 0.94;
      rotX += (-8 - rotX) * 0.02;        // drift back to the resting tilt
    }
    ball.style.transform = "rotateX(" + rotX + "deg) rotateY(" + rotY + "deg)";
    requestAnimationFrame(frame);
  }

  stage.addEventListener("pointerdown", function (e) {
    dragging = true; moved = 0; lastX = e.clientX; lastY = e.clientY;
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    var dx = e.clientX - lastX, dy = e.clientY - lastY;
    moved += Math.abs(dx) + Math.abs(dy);
    rotY += dx * 0.35; rotX = Math.max(-60, Math.min(60, rotX - dy * 0.35));
    velY = dx * 0.35; velX = -dy * 0.2;
    lastX = e.clientX; lastY = e.clientY;
  });
  function end(e) {
    if (!dragging) return;
    dragging = false;
    if (moved < 6) {
      // treat as a click on whatever tile is under the pointer
      var el = document.elementFromPoint(e.clientX, e.clientY);
      var tile = el && el.closest(".tile");
      if (tile) window.openLightbox(images, +tile.dataset.idx);
    }
  }
  stage.addEventListener("pointerup", end);
  stage.addEventListener("pointercancel", function () { dragging = false; });

  stage.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target.classList.contains("tile")) {
      e.preventDefault();
      window.openLightbox(images, +e.target.dataset.idx);
    }
  });

  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(layout, 150); });
  layout();
  requestAnimationFrame(frame);
})();
