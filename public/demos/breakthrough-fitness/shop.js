/* Breakthrough Fitness demo v3 — local sample shop and cart */
(function () {
  "use strict";

  var STORAGE_KEY = "bfn-demo-v3-cart";

  var PRODUCTS = [
  {
    "id": "bbb",
    "name": "Build Back Better online coaching",
    "category": "programs",
    "category_label": "Programs",
    "price": 100,
    "unit": "a month",
    "image": "images/shop/bbb.svg",
    "alt": "Sample program cover graphic for Build Back Better online coaching, with the Breakthrough wordmark.",
    "options_label": "",
    "options": [],
    "short": "Aaron\u2019s monthly online coaching program, listed here as a sample product.",
    "long": "Build Back Better is Aaron Hunter\u2019s monthly online coaching program. This is a sample listing for the draft shop. The live program, what it includes, and the price come from Aaron at launch. Sample price: $100 a month."
  },
  {
    "id": "meal-4",
    "name": "4-week meal plan pack",
    "category": "nutrition",
    "category_label": "Nutrition",
    "price": 79,
    "unit": "",
    "image": "images/shop/meal-4.svg",
    "alt": "Sample cover graphic for a 4-week meal plan pack.",
    "options_label": "",
    "options": [],
    "short": "A sample four-week meal plan pack. The live product and price come from Aaron at launch.",
    "long": "A sample four-week meal plan pack for this draft shop. A la carte nutrition pricing is confirmed in the consult. The live product and price come from Aaron at launch."
  },
  {
    "id": "meal-8",
    "name": "8-week meal plan pack",
    "category": "nutrition",
    "category_label": "Nutrition",
    "price": 149,
    "unit": "",
    "image": "images/shop/meal-8.svg",
    "alt": "Sample cover graphic for an 8-week meal plan pack.",
    "options_label": "",
    "options": [],
    "short": "A sample eight-week meal plan pack. The live product and price come from Aaron at launch.",
    "long": "A sample eight-week meal plan pack for this draft shop. A la carte nutrition pricing is confirmed in the consult. The live product and price come from Aaron at launch."
  },
  {
    "id": "tee",
    "name": "Breakthrough training tee",
    "category": "apparel",
    "category_label": "Apparel",
    "price": 32,
    "unit": "",
    "image": "images/shop/tee.svg",
    "alt": "Sample graphic of a navy training tee with the Breakthrough wordmark.",
    "options_label": "Size",
    "options": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "short": "A sample wordmark tee. Final designs and inventory come from Aaron at launch.",
    "long": "A sample Breakthrough Fitness and Nutrition wordmark tee for this draft. Final designs, colors, sizes, and inventory come from Aaron at launch."
  },
  {
    "id": "hoodie",
    "name": "Breakthrough hoodie",
    "category": "apparel",
    "category_label": "Apparel",
    "price": 55,
    "unit": "",
    "image": "images/shop/hoodie.svg",
    "alt": "Sample graphic of a navy hoodie with the Breakthrough wordmark.",
    "options_label": "Size",
    "options": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "short": "A sample wordmark hoodie. Final designs and inventory come from Aaron at launch.",
    "long": "A sample Breakthrough Fitness and Nutrition wordmark hoodie for this draft. Final designs, colors, sizes, and inventory come from Aaron at launch."
  },
  {
    "id": "cap",
    "name": "Breakthrough cap",
    "category": "apparel",
    "category_label": "Apparel",
    "price": 28,
    "unit": "",
    "image": "images/shop/cap.svg",
    "alt": "Sample graphic of a navy cap with a Breakthrough wordmark.",
    "options_label": "Color",
    "options": [
      "Navy",
      "Cream"
    ],
    "short": "A sample wordmark cap. Final designs and inventory come from Aaron at launch.",
    "long": "A sample Breakthrough Fitness and Nutrition wordmark cap for this draft. Final designs, colors, and inventory come from Aaron at launch."
  },
  {
    "id": "sessions-4",
    "name": "4-session training pack",
    "category": "sessions",
    "category_label": "Sessions",
    "price": 200,
    "unit": "",
    "image": "images/shop/sessions-4.svg",
    "alt": "Sample graphic for a 4-session in-person training pack.",
    "options_label": "",
    "options": [],
    "short": "A sample four-session pack for in-person training in Northern Colorado and the Denver metro.",
    "long": "A sample four-session pack for in-person training in Northern Colorado and the Denver metro, at a gym where you have a membership, after we confirm that gym allows outside training. Current rates on the main page list a 4-pack at $200. This shop listing is still a sample, and the live product and price come from Aaron at launch."
  },
  {
    "id": "sessions-8",
    "name": "8-session training pack",
    "category": "sessions",
    "category_label": "Sessions",
    "price": 400,
    "unit": "",
    "image": "images/shop/sessions-8.svg",
    "alt": "Sample graphic for an 8-session in-person training pack.",
    "options_label": "",
    "options": [],
    "short": "A sample eight-session pack for in-person training in Northern Colorado and the Denver metro.",
    "long": "A sample eight-session pack for in-person training in Northern Colorado and the Denver metro, at a gym where you have a membership, after we confirm that gym allows outside training. The live product and price come from Aaron at launch."
  }
];

  function byId(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return null;
  }

  function formatPrice(product) {
    var text = "$" + product.price;
    if (product.unit) text += " " + product.unit;
    return text;
  }

  function formatLineTotal(product, qty) {
    var text = "$" + (product.price * qty);
    if (product.unit) text += "/month";
    return text;
  }

  function cartHasMonthly(items) {
    items = items || readCart();
    return items.some(function (line) {
      var p = byId(line.id);
      return p && p.unit;
    });
  }

  function readCart() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var data = raw ? JSON.parse(raw) : [];
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return [];
    }
  }

  function writeCart(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    updateCartCount();
  }

  function cartCount(items) {
    items = items || readCart();
    return items.reduce(function (sum, line) { return sum + (line.qty || 0); }, 0);
  }

  function cartSubtotal(items) {
    items = items || readCart();
    return items.reduce(function (sum, line) {
      var p = byId(line.id);
      return p ? sum + p.price * line.qty : sum;
    }, 0);
  }

  function updateCartCount() {
    var count = cartCount();
    var nodes = document.querySelectorAll("[data-cart-count]");
    nodes.forEach(function (el) {
      el.textContent = String(count);
      el.hidden = false;
    });
    var links = document.querySelectorAll("a.nav-cart");
    links.forEach(function (link) {
      var label = count === 1 ? "Cart, 1 item" : "Cart, " + count + " items";
      link.setAttribute("aria-label", label);
    });
  }

  function addToCart(id, option, qty) {
    var product = byId(id);
    if (!product) return false;
    qty = Math.max(1, parseInt(qty, 10) || 1);
    if (product.options && product.options.length && !option) return false;
    var items = readCart();
    var found = null;
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === id && (items[i].option || "") === (option || "")) {
        found = items[i];
        break;
      }
    }
    if (found) found.qty += qty;
    else items.push({ id: id, option: option || "", qty: qty });
    writeCart(items);
    return true;
  }

  function setQty(id, option, qty) {
    qty = parseInt(qty, 10) || 0;
    var items = readCart().filter(function (line) {
      if (line.id === id && (line.option || "") === (option || "")) {
        if (qty <= 0) return false;
        line.qty = qty;
      }
      return true;
    });
    writeCart(items);
  }

  function initNav() {
    var button = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    var header = document.getElementById("site-header");
    if (button && nav) {
      button.addEventListener("click", function () {
        var open = nav.classList.toggle("is-open");
        button.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
          nav.classList.remove("is-open");
          button.setAttribute("aria-expanded", "false");
        }
      });
    }
    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  function initFilters() {
    var grid = document.getElementById("product-grid");
    var chips = document.getElementById("filter-chips");
    if (!grid || !chips) return;
    chips.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-filter]");
      if (!btn) return;
      var filter = btn.getAttribute("data-filter");
      chips.querySelectorAll("[data-filter]").forEach(function (el) {
        var on = el === btn;
        el.classList.toggle("is-active", on);
        el.setAttribute("aria-pressed", on ? "true" : "false");
      });
      grid.querySelectorAll("[data-category]").forEach(function (card) {
        var show = filter === "all" || card.getAttribute("data-category") === filter;
        card.hidden = !show;
      });
    });
  }

  function initProductPage() {
    var root = document.getElementById("product-page");
    if (!root) return;
    var params = new URLSearchParams(window.location.search);
    var id = params.get("id") || "";
    var articles = root.querySelectorAll("[data-product]");
    var found = false;
    articles.forEach(function (article) {
      var match = article.getAttribute("data-product") === id;
      article.hidden = !match;
      if (match) found = true;
    });
    var missing = document.getElementById("product-missing");
    if (missing) missing.hidden = found;
    if (found) {
      var product = byId(id);
      if (product) document.title = product.name + " | Sample shop | Draft demo v3";
    }
    root.addEventListener("submit", function (event) {
      var form = event.target.closest("[data-add-form]");
      if (!form) return;
      event.preventDefault();
      var pid = form.getAttribute("data-add-form");
      var product = byId(pid);
      var qty = (form.elements.qty && form.elements.qty.value) || "1";
      var option = "";
      if (product && product.options && product.options.length) {
        option = (form.elements.option && form.elements.option.value) || "";
        if (!option) {
          var err = form.querySelector("[data-add-status]");
          if (err) {
            err.textContent = "Choose a " + (product.options_label || "option").toLowerCase() + " first.";
            err.classList.add("is-visible");
          }
          return;
        }
      }
      var ok = addToCart(pid, option, qty);
      var status = form.querySelector("[data-add-status]");
      if (status) {
        status.textContent = ok
          ? "Added to your sample cart. Payments are not live in this demo."
          : "Could not add this item. Please try again.";
        status.classList.add("is-visible");
      }
    });
  }

  function lineLabel(line) {
    var product = byId(line.id);
    if (!product) return "Unknown item";
    return product.name + (line.option ? " (" + line.option + ")" : "");
  }

  function renderCart() {
    var root = document.getElementById("cart-page");
    if (!root) return;
    var items = readCart();
    var empty = document.getElementById("cart-empty");
    var list = document.getElementById("cart-list");
    var summary = document.getElementById("cart-summary");
    if (empty) empty.hidden = items.length > 0;
    if (list) list.hidden = items.length === 0;
    if (summary) summary.hidden = items.length === 0;
    if (!list || items.length === 0) return;
    list.innerHTML = items.map(function (line, index) {
      var product = byId(line.id);
      if (!product) return "";
      var optionAttr = line.option ? encodeURIComponent(line.option) : "";
      return (
        '<li class="cart-line" data-id="' + product.id + '" data-option="' + optionAttr + '">' +
          '<a class="cart-thumb" href="product.html?id=' + product.id + '">' +
            '<img src="' + product.image + '" alt="">' +
          "</a>" +
          '<div class="cart-info">' +
            '<p class="cart-kicker"><span class="sample-badge">SAMPLE</span> ' + product.category_label + "</p>" +
            '<p class="cart-name"><a href="product.html?id=' + product.id + '">' + lineLabel(line) + "</a></p>" +
            '<p class="shop-price-note">Sample price: ' + formatPrice(product) + "</p>" +
          "</div>" +
          '<div class="cart-qty">' +
            '<label class="sr" for="qty-' + index + '">Quantity for ' + lineLabel(line) + "</label>" +
            '<div class="qty-stepper">' +
              '<button type="button" class="qty-btn" data-act="dec" aria-label="Decrease quantity">−</button>' +
              '<input id="qty-' + index + '" class="qty-input" type="number" min="1" max="20" value="' + line.qty + '">' +
              '<button type="button" class="qty-btn" data-act="inc" aria-label="Increase quantity">+</button>' +
            "</div>" +
            '<button type="button" class="link-btn" data-act="remove">Remove</button>' +
          "</div>" +
          '<p class="cart-line-total">' + formatLineTotal(product, line.qty) + "</p>" +
        "</li>"
      );
    }).join("");
    var sub = document.getElementById("cart-subtotal");
    if (sub) sub.textContent = "$" + cartSubtotal(items);
    var monthly = document.getElementById("cart-monthly-note");
    if (monthly) monthly.hidden = !cartHasMonthly(items);
  }

  function initCartPage() {
    var root = document.getElementById("cart-page");
    if (!root) return;
    renderCart();
    root.addEventListener("click", function (event) {
      var line = event.target.closest(".cart-line");
      if (!line) return;
      var id = line.getAttribute("data-id");
      var option = decodeURIComponent(line.getAttribute("data-option") || "");
      var act = event.target.getAttribute("data-act");
      var input = line.querySelector(".qty-input");
      var qty = parseInt(input && input.value, 10) || 1;
      if (act === "inc") setQty(id, option, qty + 1);
      else if (act === "dec") setQty(id, option, qty - 1);
      else if (act === "remove") setQty(id, option, 0);
      else return;
      renderCart();
    });
    root.addEventListener("change", function (event) {
      var input = event.target.closest(".qty-input");
      if (!input) return;
      var line = input.closest(".cart-line");
      if (!line) return;
      setQty(line.getAttribute("data-id"), decodeURIComponent(line.getAttribute("data-option") || ""), input.value);
      renderCart();
    });
  }

  function initCheckout() {
    var root = document.getElementById("checkout-page");
    if (!root) return;
    var items = readCart();
    var empty = document.getElementById("checkout-empty");
    var form = document.getElementById("checkout-form");
    if (empty) empty.hidden = items.length > 0;
    if (form) form.hidden = items.length === 0;
    var list = document.getElementById("checkout-lines");
    if (list && items.length) {
      list.innerHTML = items.map(function (line) {
        var product = byId(line.id);
        if (!product) return "";
        return "<li><span>" + lineLabel(line) + "</span><span>× " + line.qty + "</span><span>" + formatLineTotal(product, line.qty) + "</span></li>";
      }).join("");
    }
    var sub = document.getElementById("checkout-subtotal");
    if (sub) sub.textContent = "$" + cartSubtotal(items);
    var monthly = document.getElementById("checkout-monthly-note");
    if (monthly) monthly.hidden = !cartHasMonthly(items);
    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var note = document.getElementById("checkout-blocked");
        if (note) {
          note.textContent = "Sample checkout, payments not live in this demo. The Pay button does not take payment. Checkout will run on Stripe in Aaron’s name (or HighLevel payments) at launch.";
          note.focus();
        }
      });
    }
    var pay = document.getElementById("pay-button");
    if (pay) {
      pay.addEventListener("click", function (event) {
        event.preventDefault();
      });
    }
  }

  initNav();
  updateCartCount();
  initFilters();
  initProductPage();
  initCartPage();
  initCheckout();
})();
