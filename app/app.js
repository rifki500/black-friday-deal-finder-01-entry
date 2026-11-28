// Verdict — the app logic: renders the deals, grades each one, and runs
// the search, category / store / discount filters and sorting.
// No network calls: everything on the page comes from deals.js.

import { DEALS, CHECKED_AT, CATEGORIES, STORES } from "./deals.js";

const grid = document.getElementById("deal-grid");
const countLine = document.getElementById("result-count");
const searchBox = document.getElementById("search");
const categoryRow = document.getElementById("category-chips");
const storeSelect = document.getElementById("store-filter");
const discountSelect = document.getElementById("discount-filter");
const sortSelect = document.getElementById("sort");
const checkedLine = document.getElementById("checked-line");
const topList = document.getElementById("top-deals");

const state = {
  query: "",
  category: "All",
  store: "All",
  minDiscount: 0,
  sort: "discount",
};

function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function discountPct(d) {
  return Math.round((1 - d.sale / d.usual) * 100);
}

function saved(d) {
  return d.usual - d.sale;
}

// The verdict: how good the deal really is, from the size of the cut
// alone. A small cut on a brand-new product is labelled honestly.
function verdict(d) {
  const pct = discountPct(d);
  if (pct >= 50) return { label: "STEAL", tone: "steal", why: pct + "% off — a deep cut" };
  if (pct >= 25) return { label: "STRONG DEAL", tone: "strong", why: pct + "% off — well below usual" };
  if (pct >= 15) return { label: "SOLID DEAL", tone: "solid", why: pct + "% off — a real saving" };
  return { label: "MILD DEAL", tone: "mild", why: pct + "% off — a small cut, check again on Cyber Monday" };
}

function compareNote(d) {
  if (!d.group) return "";
  const others = DEALS.filter((x) => x.group === d.group && x.id !== d.id);
  if (!others.length) return "";
  const best = others.reduce((a, b) => (a.sale < b.sale ? a : b));
  if (d.sale <= best.sale) {
    return "Cheapest here — also at " + best.store + " for " + money(best.sale) + ".";
  }
  return (
    "Also at " +
    best.store +
    " for " +
    money(best.sale) +
    " — $" +
    (d.sale - best.sale).toFixed(2) +
    " cheaper there."
  );
}

function dealCard(d) {
  const v = verdict(d);
  const pct = discountPct(d);
  const note = compareNote(d);
  const article = document.createElement("article");
  article.className = "deal-card";
  article.dataset.store = d.store;
  article.dataset.category = d.category;
  article.innerHTML =
    '<div class="card-top">' +
    '<span class="store">' + d.store + "</span>" +
    '<span class="verdict verdict-' + v.tone + '">' + v.label + "</span>" +
    "</div>" +
    '<h3 class="product">' + d.product + "</h3>" +
    '<p class="category">' + d.category + "</p>" +
    '<div class="prices">' +
    '<span class="sale">' + money(d.sale) + "</span>" +
    '<span class="usual"><s>' + money(d.usual) + "</s></span>" +
    '<span class="pct">−' + pct + "%</span>" +
    "</div>" +
    '<p class="saved">You save ' + money(saved(d)) + " (" + v.why + ").</p>" +
    '<p class="evidence">' + d.evidence + "</p>" +
    (note ? '<p class="compare">' + note + "</p>" : "") +
    '<a class="store-link" href="' + d.url + '" target="_blank" rel="noopener">View at ' + d.store + " ↗</a>" +
    '<p class="checked">Price checked ' + CHECKED_AT + " · Source: " + d.source + "</p>";
  return article;
}

function applyFilters() {
  const q = state.query.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPct(d) < state.minDiscount) return false;
    if (q) {
      const hay = (d.product + " " + d.store + " " + d.category).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  if (state.sort === "discount") list.sort((a, b) => discountPct(b) - discountPct(a));
  if (state.sort === "saved") list.sort((a, b) => saved(b) - saved(a));
  if (state.sort === "price-low") list.sort((a, b) => a.sale - b.sale);
  if (state.sort === "price-high") list.sort((a, b) => b.sale - a.sale);
  grid.replaceChildren(...list.map(dealCard));
  countLine.textContent =
    list.length +
    (list.length === 1 ? " deal" : " deals") +
    " · " +
    list.length +
    " of " +
    DEALS.length +
    " verified";
  if (!list.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No deals match those filters. Try clearing the search or lowering the discount filter.";
    grid.append(empty);
  }
}

function buildChips() {
  CATEGORIES.forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (c === "All" ? " active" : "");
    b.textContent = c;
    b.addEventListener("click", () => {
      state.category = c;
      categoryRow.querySelectorAll(".chip").forEach((x) => x.classList.toggle("active", x === b));
      applyFilters();
    });
    categoryRow.append(b);
  });
}

function buildStores() {
  STORES.forEach((s) => {
    const o = document.createElement("option");
    o.value = s;
    o.textContent = s === "All" ? "All stores" : s;
    storeSelect.append(o);
  });
}

function buildTop() {
  const top = [...DEALS].sort((a, b) => discountPct(b) - discountPct(a)).slice(0, 3);
  topList.replaceChildren(
    ...top.map((d, i) => {
      const li = document.createElement("li");
      li.innerHTML =
        "<span class='rank'>#" + (i + 1) + "</span> " +
        "<strong>" + d.product + "</strong> — " +
        money(d.sale) +
        " at " +
        d.store +
        " (−" + discountPct(d) + "%)";
      return li;
    }),
  );
}

searchBox.addEventListener("input", () => {
  state.query = searchBox.value;
  applyFilters();
});
storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  applyFilters();
});
discountSelect.addEventListener("change", () => {
  state.minDiscount = Number(discountSelect.value);
  applyFilters();
});
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  applyFilters();
});

checkedLine.textContent =
  "All " + DEALS.length + " prices checked " + CHECKED_AT +
  " — read on the store's own page or in a deals source that names the store. " +
  "Prices can change; the link goes to the store so you can confirm before you buy.";
buildChips();
buildStores();
buildTop();
applyFilters();
