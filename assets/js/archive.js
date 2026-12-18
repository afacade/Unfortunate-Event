/* ARCHIVE page: full-width 2-column grid of sections (n-nine style), and a
   photo gallery for archive.html#<slug>. */
(function () {
  var S = window.SITE || {};
  var sections = (S.archive && S.archive.sections) || [];
  var root = document.getElementById("archive");
  var esc = window.esc;

  // A section's cover is one wide image, or two images shown side by side.
  function coverImages(s) {
    if (Array.isArray(s.cover)) return s.cover.slice(0, 2);
    if (s.cover) return [s.cover];
    return (s.photos || []).slice(0, 2);
  }
  // Text that slides in on hover: the title, then each line of the subtitle.
  function lines(s) {
    var out = [s.title];
    if (s.subtitle) out = out.concat(String(s.subtitle).split("\n"));
    return out;
  }

  function renderGrid() {
    document.title = "Archive — " + S.brand;
    document.body.classList.remove("is-gallery");
    root.innerHTML =
      '<h1 class="sr-only">Archive</h1>' +
      '<ul class="archive-links">' +
      sections
        .map(function (s) {
          var imgs = coverImages(s);
          return (
            '<li><a href="#' + esc(s.slug) + '">' +
            '<div class="archive-links__image' + (imgs.length > 1 ? " is-pair" : "") + '">' +
            imgs.map(function (src) { return '<img src="' + esc(src) + '" alt="" loading="lazy">'; }).join("") +
            "</div>" +
            '<div class="archive-links__data">' +
            lines(s).map(function (l) { return "<span>" + esc(l) + "</span>"; }).join("") +
            "</div>" +
            "</a></li>"
          );
        })
        .join("") +
      "</ul>";
  }

  function renderGallery(s) {
    document.title = s.title + " — Archive — " + S.brand;
    document.body.classList.add("is-gallery");
    var photos = s.photos || [];
    root.innerHTML =
      '<header class="collection-head">' +
      '<a class="back" href="#">← ARCHIVE</a>' +
      "<h1>" + esc(s.title) + "</h1>" +
      (s.subtitle ? "<p>" + esc(String(s.subtitle).replace(/\n/g, " ")) + "</p>" : "") +
      "</header>" +
      '<div class="collection">' +
      photos
        .map(function (p, i) {
          return '<button class="collection__item" data-i="' + i + '" aria-label="Open photo ' + (i + 1) + '"><img src="' + esc(p) + '" alt="" loading="lazy"></button>';
        })
        .join("") +
      "</div>" +
      '<p class="collection-foot"><a class="back" href="#">← BACK TO ARCHIVE</a></p>';
    root.querySelectorAll(".collection__item").forEach(function (b) {
      b.addEventListener("click", function () { window.openLightbox(photos, +b.dataset.i); });
    });
  }

  function route() {
    var slug = decodeURIComponent(location.hash.slice(1));
    var s = sections.filter(function (x) { return x.slug === slug; })[0];
    if (s) renderGallery(s); else renderGrid();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();
