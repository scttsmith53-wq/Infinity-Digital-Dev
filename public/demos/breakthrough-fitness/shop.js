/* Breakthrough Fitness demo v5 — localStorage cart wired into the Stitch pages */
(function () {
  "use strict";

  var STORAGE_KEY = "bfn-demo-v5-cart";

  var PRODUCTS = [
    {
      id: "bbb-guide",
      name: "Build Back Better: 12-Week Foundation Training Guide",
      addNames: ["Build Back Better: 12-Week Guide", "Build Back Better: 12-Week Foundation Training Guide"],
      category: "digital",
      categoryLabel: "Digital Program",
      badge: "PDF+Video",
      priceNote: "One-time payment",
      price: 49,
      image: "images/stitch/stitch-12.jpg",
      alt: "Digital tablet mockup displaying athletic training protocol and workout charts",
      short: "Periodized strength foundations, progressive load mechanics, video demonstration index, and recovery protocols."
    },
    {
      id: "heavyweight-tee",
      name: "Breakthrough Heavyweight Athletic Tee",
      addNames: ["Heavyweight Athletic Tee", "Breakthrough Heavyweight Athletic Tee"],
      category: "apparel",
      categoryLabel: "Apparel & Gear",
      badge: "Unisex S-3XL",
      priceNote: "One-time payment",
      price: 34,
      image: "images/stitch/stitch-13.jpg",
      alt: "Premium athletic heavyweight obsidian black t-shirt folded on a dark surface",
      short: "Obsidian Black, tri-blend durable cotton, unisex athletic cut featuring the custom Breakthrough chest crest."
    },
    {
      id: "snapback",
      name: "Breakthrough Performance Snapback",
      addNames: ["Performance Snapback Hat", "Breakthrough Performance Snapback"],
      category: "apparel",
      categoryLabel: "Apparel & Gear",
      badge: "One Size",
      priceNote: "One-time payment",
      price: 28,
      image: "images/stitch/stitch-14.jpg",
      alt: "Athletic performance snapback hat with embroidered orange emblem",
      short: "Heather gray and matte black panels with a 3D high-density embroidered crest and a moisture-wicking internal headband."
    },
    {
      id: "macro-blueprint",
      name: "Custom Macronutrient & Meal Blueprint",
      addNames: ["Custom Macronutrient Blueprint", "Custom Macronutrient & Meal Blueprint"],
      category: "digital",
      categoryLabel: "Digital Plans & Nutrition",
      badge: "Coach Reviewed",
      priceNote: "One-time payment",
      price: 75,
      image: "images/stitch/stitch-15.jpg",
      alt: "Nutrition dashboard on a laptop with meal prep ingredients",
      short: "Intake assessment reviewed by Aaron, with custom macro targets and a meal blueprint."
    },
    {
      id: "lifting-straps",
      name: "Lifting Straps & Wrist Wraps Set",
      addNames: ["Lifting Straps & Wrist Wraps", "Lifting Straps & Wrist Wraps Set", "Lifting Straps", "Heavyweight Lifting Straps"],
      category: "apparel",
      categoryLabel: "Apparel & Gear",
      badge: "Bundle Pair",
      priceNote: "One-time payment",
      price: 22,
      image: "images/stitch/stitch-16.jpg",
      alt: "Heavy-duty black cotton gym wrist wraps and lifting straps",
      short: "Neoprene padding and heavy traction webbing for pulling work."
    },
    {
      id: "front-range-hoodie",
      name: "Colorado Front Range Hoodie",
      addNames: ["Front Range Hoodie", "Colorado Front Range Hoodie"],
      category: "apparel",
      categoryLabel: "Apparel & Gear",
      badge: "Unisex S-XXL",
      priceNote: "One-time payment",
      price: 58,
      image: "images/stitch/stitch-17.jpg",
      alt: "Athletic fleece hoodie in deep charcoal with burnt orange hood trim",
      short: "High-neck crossover hood and a double-stitched kangaroo pocket."
    },
    {
      id: "whey-isolate",
      name: "Grass-Fed Whey Protein Isolate",
      addNames: ["Grass-Fed Whey Isolate", "Grass-Fed Whey Protein Isolate"],
      category: "supplements",
      categoryLabel: "Supplements & Nutrition",
      badge: "Isolate",
      priceNote: "One-time payment",
      price: 54,
      image: "images/stitch/stitch-18.jpg",
      alt: "Matte black grass-fed whey protein isolate tub",
      short: "Grass-fed whey isolate. Final formula and inventory come at launch."
    },
    {
      id: "voucher-4pack",
      name: "4-Pack In-Person Training Voucher",
      addNames: ["4-Pack In-Person Voucher", "4-Pack In-Person Training Voucher"],
      category: "coaching",
      categoryLabel: "Coaching Add-ons",
      badge: "90-day",
      priceNote: "One-time payment",
      price: 200,
      image: "images/stitch/stitch-19.jpg",
      alt: "Coach cueing an athlete on deadlift form in a private gym",
      short: "Four in-person sessions. Valid for 90 days from purchase at launch."
    }
  ];

  function normName(s) {
    return String(s || "")
      .replace(/&amp;/g, "&")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function byId(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return null;
  }

  function byName(name) {
    var n = normName(name);
    for (var i = 0; i < PRODUCTS.length; i++) {
      var p = PRODUCTS[i];
      if (normName(p.name) === n) return p;
      for (var j = 0; j < p.addNames.length; j++) {
        if (normName(p.addNames[j]) === n) return p;
      }
    }
    return null;
  }

  function formatMoney(n) {
    return "$" + Number(n).toFixed(2);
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
      if (count <= 0) {
        el.setAttribute("hidden", "hidden");
        el.style.display = "none";
      } else {
        el.removeAttribute("hidden");
        el.style.display = "";
      }
    });
  }

  function addToCart(id, option, qty) {
    var product = byId(id);
    if (!product) return false;
    qty = Math.max(1, parseInt(qty, 10) || 1);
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

  function addToCartByName(name, qty) {
    var product = byName(name);
    if (!product) return false;
    return addToCart(product.id, "", qty || 1);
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

  function lineLabel(line) {
    var product = byId(line.id);
    if (!product) return "Unknown item";
    return product.name + (line.option ? " (" + line.option + ")" : "");
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderStitchCart() {
    var list = document.getElementById("cart-items");
    if (!list) return;
    var items = readCart();
    var empty = document.getElementById("cart-empty");
    if (empty) {
      if (items.length === 0) empty.classList.remove("hidden");
      else empty.classList.add("hidden");
    }
    if (items.length === 0) {
      list.innerHTML = "";
    } else {
      list.innerHTML = items.map(function (line, index) {
        var product = byId(line.id);
        if (!product) return "";
        var itemId = "cart-item-" + index;
        var qtyId = "qty-" + index;
        return (
          '<div class="bg-surface-container p-6 rounded-xl relative shadow-md transition-all hover:bg-surface-container-high group" id="' + itemId + '" data-id="' + product.id + '">' +
            '<div class="flex flex-col sm:flex-row gap-5 items-start">' +
              '<div class="w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden shrink-0 relative bg-surface-container-lowest">' +
                '<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt="' + escapeHtml(product.alt) + '" src="' + product.image + '">' +
                (product.badge ? '<span class="absolute bottom-1 right-1 bg-surface-container-lowest/90 px-1.5 py-0.5 rounded text-[10px] font-label-sm uppercase tracking-wider text-primary">' + escapeHtml(product.badge) + "</span>" : "") +
              "</div>" +
              '<div class="flex-1 min-w-0 flex flex-col justify-between h-full">' +
                '<div class="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">' +
                  "<div>" +
                    '<div class="flex flex-wrap items-center gap-2 mb-1.5">' +
                      '<span class="font-label-sm text-label-sm uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary-container/20 text-primary font-bold">' + escapeHtml(product.categoryLabel) + "</span>" +
                    "</div>" +
                    '<h3 class="font-headline-sm text-headline-sm uppercase tracking-wide text-on-surface group-hover:text-primary transition-colors">' + escapeHtml(product.name) + "</h3>" +
                    '<p class="font-body-sm text-body-sm text-on-surface-variant mt-1">' + escapeHtml(product.short) + "</p>" +
                  "</div>" +
                  '<div class="text-right sm:shrink-0">' +
                    '<span class="font-headline-sm text-headline-sm text-on-surface">' + formatMoney(product.price * line.qty) + "</span>" +
                    '<p class="font-label-sm text-label-sm text-on-surface-variant uppercase">' + escapeHtml(product.priceNote) + "</p>" +
                  "</div>" +
                "</div>" +
                '<div class="flex items-center justify-between mt-5 pt-4 bg-surface-container-lowest/30 px-3 py-2 rounded-lg">' +
                  '<div class="flex items-center gap-3">' +
                    '<span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Qty</span>' +
                    '<div class="flex items-center bg-surface-container-lowest rounded-lg p-1">' +
                      '<button type="button" class="w-7 h-7 flex items-center justify-center rounded bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors active:scale-95" onclick="changeQty(\'' + qtyId + "', -1, " + product.price + ')">' +
                        '<span class="material-symbols-outlined text-[16px]">remove</span>' +
                      "</button>" +
                      '<span class="w-9 text-center font-label-md text-label-md text-on-surface" id="' + qtyId + '">' + line.qty + "</span>" +
                      '<button type="button" class="w-7 h-7 flex items-center justify-center rounded bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors active:scale-95" onclick="changeQty(\'' + qtyId + "', 1, " + product.price + ')">' +
                        '<span class="material-symbols-outlined text-[16px]">add</span>' +
                      "</button>" +
                    "</div>" +
                  "</div>" +
                  '<div class="flex items-center gap-4">' +
                    '<button type="button" class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1.5" onclick="removeItem(\'' + itemId + "')\">" +
                      '<span class="material-symbols-outlined text-[18px]">delete</span>' +
                      '<span class="hidden sm:inline">Remove</span>' +
                    "</button>" +
                  "</div>" +
                "</div>" +
              "</div>" +
            "</div>" +
          "</div>"
        );
      }).join("");
    }

    var nextSub = cartSubtotal(items);
    window.subtotal = nextSub;
    try { subtotal = nextSub; } catch (e) {}
    if (typeof window.recalculateTotals === "function") {
      window.recalculateTotals();
    }
    var n = cartCount(items);
    var summaryCount = document.getElementById("cart-summary-count");
    if (summaryCount) {
      summaryCount.textContent = n === 1 ? "1 Item" : n + " Items";
    }
    var stepper = document.getElementById("cart-stepper-count");
    if (stepper) {
      stepper.textContent = n === 1 ? "Items (1)" : "Items (" + n + ")";
    }
  }

  function bindCartGlobals() {
    window.changeQty = function (elementId, delta, unitPrice) {
      var qtyElem = document.getElementById(elementId);
      if (!qtyElem) return;
      var item = qtyElem.closest("[data-id]");
      if (!item) return;
      var currentVal = parseInt(qtyElem.textContent, 10) || 1;
      var newVal = currentVal + delta;
      if (newVal < 1) newVal = 1;
      setQty(item.getAttribute("data-id"), "", newVal);
      renderStitchCart();
    };

    window.removeItem = function (itemId) {
      var itemNode = document.getElementById(itemId);
      if (!itemNode) return;
      var id = itemNode.getAttribute("data-id");
      setQty(id, "", 0);
      renderStitchCart();
    };

    var prevUpsell = window.addUpsell;
    window.addUpsell = function (title, price, btn) {
      var ok = addToCartByName(title, 1);
      if (ok && btn) {
        btn.textContent = "Added!";
        btn.disabled = true;
        btn.classList.add("bg-primary-container", "text-on-primary-container");
      }
      renderStitchCart();
      if (!ok && typeof prevUpsell === "function") prevUpsell(title, price, btn);
    };

    window.handleCheckoutModal = function () {
      window.location.href = "checkout.html";
    };
  }

  function initConsultForm() {
    var form = document.getElementById("consult-form");
    if (!form) return;
    form.removeAttribute("onsubmit");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var nameEl = document.getElementById("name");
      var contactEl = document.getElementById("contact");
      var goalEl = document.getElementById("goal");
      var name = nameEl ? nameEl.value.trim() : "";
      var contact = contactEl ? contactEl.value.trim() : "";
      var goal = goalEl ? goalEl.value.trim() : "";
      if (!name || !contact) {
        var missing = document.getElementById("consult-success");
        if (missing) {
          missing.hidden = false;
          missing.textContent = "Please add your name and an email or phone number so Scott can reach you.";
        }
        return;
      }
      var body = "Name: " + name + "\nEmail or phone: " + contact + "\nGoal: " + goal;
      var href = "mailto:scttsmith53@gmail.com?subject=" +
        encodeURIComponent("Breakthrough Fitness consult request") +
        "&body=" + encodeURIComponent(body);
      window.location.href = href;
      var success = document.getElementById("consult-success");
      if (success) {
        success.hidden = false;
        success.textContent = "Your email app should open a message to Scott at Infinity Digital Development (scttsmith53@gmail.com). If it does not, use the email link under the form.";
      }
    });
  }

  function initCheckout() {
    var root = document.getElementById("checkout-page");
    if (!root) return;
    var items = readCart();
    var empty = document.getElementById("checkout-empty");
    var form = document.getElementById("checkout-form");
    if (empty) {
      if (items.length > 0) empty.classList.add("hidden");
      else empty.classList.remove("hidden");
    }
    if (form) {
      if (items.length === 0) form.classList.add("hidden");
      else form.classList.remove("hidden");
    }
    var list = document.getElementById("checkout-lines");
    if (list) {
      list.innerHTML = items.map(function (line) {
        var product = byId(line.id);
        if (!product) return "";
        return (
          '<li class="flex items-start justify-between gap-4 py-3 border-b border-outline-variant/20">' +
            '<div class="flex items-start gap-3 min-w-0">' +
              '<img class="w-14 h-14 rounded-lg object-cover shrink-0" src="' + product.image + '" alt="">' +
              "<div><p class=\"font-title-md text-title-md text-on-surface\">" + escapeHtml(lineLabel(line)) + "</p>" +
              '<p class="font-label-sm text-label-sm text-on-surface-variant uppercase">Qty ' + line.qty + "</p></div>" +
            "</div>" +
            '<span class="font-headline-sm text-headline-sm text-on-surface shrink-0">' + formatMoney(product.price * line.qty) + "</span>" +
          "</li>"
        );
      }).join("");
    }
    var sub = document.getElementById("checkout-subtotal");
    if (sub) sub.textContent = formatMoney(cartSubtotal(items));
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
        var note = document.getElementById("checkout-blocked");
        if (note) {
          note.textContent = "Sample checkout, payments not live in this demo. The Pay button does not take payment. Checkout will run on Stripe in Aaron’s name (or HighLevel payments) at launch.";
          note.focus();
        }
      });
    }
  }


  function initMobileNav() {
    var btn = document.getElementById("nav-toggle");
    var panel = document.getElementById("mobile-nav");
    if (!btn || !panel) return;
    var icon = btn.querySelector(".material-symbols-outlined");
    btn.addEventListener("click", function () {
      var open = panel.classList.contains("hidden");
      if (open) panel.classList.remove("hidden");
      else panel.classList.add("hidden");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (icon) icon.textContent = open ? "close" : "menu";
    });
    panel.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        panel.classList.add("hidden");
        btn.setAttribute("aria-expanded", "false");
        if (icon) icon.textContent = "menu";
      }
    });
  }

  window.BFN = {
    PRODUCTS: PRODUCTS,
    byId: byId,
    byName: byName,
    addToCart: addToCart,
    addToCartByName: addToCartByName,
    setQty: setQty,
    readCart: readCart,
    cartCount: cartCount,
    cartSubtotal: cartSubtotal,
    updateCartCount: updateCartCount,
    renderStitchCart: renderStitchCart
  };

  bindCartGlobals();
  updateCartCount();
  initConsultForm();
  renderStitchCart();
  initCheckout();
  initMobileNav();
})();
