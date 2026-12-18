/* SHOP page: products from config.js, each "Buy" button opens its Stripe Payment Link. */
(function () {
  var S = window.SITE || {};
  var products = (S.shop && S.shop.products) || [];
  var root = document.getElementById("shop");
  var esc = window.esc;

  if (!products.length) {
    root.insertAdjacentHTML("beforeend", '<p class="empty">New pieces coming soon.</p>');
    return;
  }

  var grid = document.createElement("div");
  grid.className = "shop-grid";
  grid.innerHTML = products
    .map(function (p, i) {
      var imgs = p.images || [];
      var btn;
      if (p.soldOut) btn = '<span class="buy is-off">Sold out</span>';
      else if (p.stripeLink) btn = '<a class="buy" href="' + esc(p.stripeLink) + '">Buy</a>';
      else btn = '<span class="buy is-off">Coming soon</span>';
      return (
        '<article class="product">' +
        '<button class="product__img" data-i="' + i + '" aria-label="View photos of ' + esc(p.name) + '">' +
        (imgs[0] ? '<img src="' + esc(imgs[0]) + '" alt="' + esc(p.name) + '" loading="lazy">' : "") +
        "</button>" +
        '<div class="product__info"><h2>' + esc(p.name) + "</h2><span>" + esc(p.price) + "</span></div>" +
        (p.description ? '<p class="product__desc">' + esc(p.description) + "</p>" : "") +
        btn +
        "</article>"
      );
    })
    .join("");
  root.appendChild(grid);

  grid.querySelectorAll(".product__img").forEach(function (b) {
    b.addEventListener("click", function () {
      var imgs = products[+b.dataset.i].images || [];
      if (imgs.length) window.openLightbox(imgs, 0);
    });
  });
})();
