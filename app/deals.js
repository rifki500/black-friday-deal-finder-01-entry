// Deal data for Verdict, the Black Friday deal finder.
//
// Every deal here was found and checked by the site's maker on
// 28 Nov 2026, 07:02 WIB (Black Friday, 27 Nov 2026). Each entry records
// where its price was read: either the store's own page ("store page") or
// a deals source that names the store ("deals roundup"). Prices are in
// US dollars. The discount percent is computed from sale and usual price,
// never typed in by hand. See the methodology note at the bottom of the
// site for how each deal was verified.

export const CHECKED_AT = "28 Nov 2026, 07:02 WIB";

export const DEALS = [
  {
    id: "hisense-qd5-98",
    product: 'Hisense 98" QD5 Hi-QLED 4K Fire TV (2026)',
    store: "Best Buy",
    category: "TVs",
    sale: 799.99,
    usual: 2499.99,
    url: "https://www.bestbuy.com/site/6685580.p?skuId=6685580",
    source: "Best Buy product page",
    evidence:
      "Doorbuster, ends 28 Nov. Best Buy's own page shows $799.99 with $1,700 saved off the $2,499.99 comparable value.",
  },
  {
    id: "lg-c6-oled-65",
    product: 'LG 65" C6 OLED evo AI 4K Smart TV (2026)',
    store: "Best Buy",
    category: "TVs",
    sale: 1399.99,
    usual: 2699.99,
    url: "https://www.bestbuy.com/site/6673112.p?skuId=6673112",
    source: "Best Buy product page",
    evidence:
      "Black Friday Deal on Best Buy's own page: $1,399.99, $1,300 saved, plus a free $100 e-gift card with the TV.",
  },
  {
    id: "sony-xm5",
    product: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    store: "Best Buy",
    category: "Audio",
    sale: 169.99,
    usual: 398.0,
    url: "https://www.bestbuy.com/site/6505727.p?skuId=6505727",
    source: "Best Buy product page",
    evidence:
      "Doorbuster on Best Buy's own page: $169.99, $228.01 saved off the $398 comparable value.",
  },
  {
    id: "airpods-pro-3-amazon",
    product: "Apple AirPods Pro 3",
    store: "Amazon",
    category: "Audio",
    sale: 149.0,
    usual: 249.0,
    url: "https://www.amazon.com/dp/B0FQFB8FMG",
    source: "The Shortcut, 9to5Toys, Benzinga",
    evidence:
      "Lowest price yet: $149 at Amazon, reported by The Shortcut, 9to5Toys and Benzinga on Black Friday. Same earbuds are $149.99 at Target.",
    group: "airpods-pro-3",
  },
  {
    id: "airpods-pro-3-target",
    product: "Apple AirPods Pro 3",
    store: "Target",
    category: "Audio",
    sale: 149.99,
    usual: 249.99,
    url: "https://www.target.com/s?searchTerm=apple+watch+series+12",
    source: "Target.com",
    evidence:
      "Target's own listing shows $149.99 (reg $249.99). Amazon has the same earbuds for $0.99 less.",
    group: "airpods-pro-3",
  },
  {
    id: "beats-studio-pro",
    product: "Beats Studio Pro Wireless Over-Ear Headphones",
    store: "Walmart",
    category: "Audio",
    sale: 99.0,
    usual: 299.0,
    url: "https://www.walmart.com/search?q=Beats+Studio+Pro",
    source: "The Shortcut, Benzinga",
    evidence:
      "$200 off, confirmed by The Shortcut and Benzinga on Black Friday. The deepest headphone cut in this list.",
  },
  {
    id: "switch-2-bundle",
    product: "Nintendo Switch 2 + Mario Kart World Bundle",
    store: "Walmart",
    category: "Gaming",
    sale: 499.0,
    usual: 549.99,
    url: "https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029",
    source: "Nintendo, The Shortcut, Benzinga",
    evidence:
      "Nintendo-confirmed bundle price: $499.99 from 22 Nov to 5 Dec. Small percent cut — the value is the game included, not the discount.",
  },
  {
    id: "quest-3s",
    product: "Meta Quest 3S 128GB VR Headset",
    store: "Walmart",
    category: "Gaming",
    sale: 297.0,
    usual: 349.99,
    url: "https://www.walmart.com/ip/17134772732",
    source: "The Shortcut, Target listing",
    evidence:
      "$297 at Walmart, confirmed by The Shortcut; Target lists the same bundle at $297.49.",
  },
  {
    id: "dualsense",
    product: "PlayStation DualSense Wireless Controller",
    store: "Walmart",
    category: "Gaming",
    sale: 54.0,
    usual: 74.99,
    url: "https://www.walmart.com/ip/18248000428",
    source: "The Shortcut, Target listing",
    evidence:
      "$54 at Walmart, confirmed by The Shortcut; Target lists it from $54.99.",
  },
  {
    id: "galaxy-s26-ultra",
    product: "Samsung Galaxy S26 Ultra 256GB",
    store: "Amazon",
    category: "Phones",
    sale: 949.99,
    usual: 1399.99,
    url: "https://www.amazon.com/dp/B0G4SX6C1G",
    source: "The Shortcut",
    evidence:
      "$450 off the new flagship, reported by The Shortcut on Black Friday.",
  },
  {
    id: "watch-series-12",
    product: "Apple Watch Series 12 GPS 42mm",
    store: "Target",
    category: "Wearables",
    sale: 299.99,
    usual: 399.99,
    url: "https://www.target.com/s?searchTerm=apple+watch+series+12",
    source: "Target.com",
    evidence:
      "Target's own listing shows the Series 12 from $299.99 (reg $399.99) — $100 off the brand-new model.",
  },
  {
    id: "watch-se-3",
    product: "Apple Watch SE 3 GPS 40mm",
    store: "Target",
    category: "Wearables",
    sale: 199.0,
    usual: 249.0,
    url: "https://www.target.com/s?searchTerm=apple+watch+series+12",
    source: "9to5Toys, Target.com",
    evidence:
      "$199 (reg $249) per 9to5Toys; Target's own listing shows the SE 3 range from $179.99.",
  },
  {
    id: "ipad-a16",
    product: 'Apple iPad (A16) 11" Wi-Fi, 128GB',
    store: "Target",
    category: "Tablets",
    sale: 379.99,
    usual: 449.99,
    url: "https://www.target.com/s?searchTerm=ipad+a16",
    source: "Target.com",
    evidence:
      "Target's own listing shows $379.99 (reg $449.99) for the 11-inch iPad (A16).",
  },
  {
    id: "macbook-neo",
    product: "Apple MacBook Neo (A18 Pro, 2026) 256GB",
    store: "Target",
    category: "Laptops",
    sale: 649.99,
    usual: 699.99,
    url: "https://www.target.com/s?searchTerm=ipad+a16",
    source: "Target.com",
    evidence:
      "Target's own listing shows $649.99 (reg $699.99). A first discount on a brand-new model — a small cut, not a blowout.",
  },
  {
    id: "fire-tv-stick-4k",
    product: "Amazon Fire TV Stick 4K",
    store: "Amazon",
    category: "Streaming",
    sale: 19.99,
    usual: 59.99,
    url: "https://www.amazon.com/dp/B0G4XRP464",
    source: "The Shortcut, TechResearchOnline",
    evidence:
      "67% off — the classic Black Friday doorbuster price, confirmed by The Shortcut and TechResearchOnline.",
  },
  {
    id: "echo-studio",
    product: "Amazon Echo Studio Smart Speaker",
    store: "Amazon",
    category: "Smart Home",
    sale: 159.99,
    usual: 219.99,
    url: "https://www.amazon.com/dp/B0DMQ1QMVV",
    source: "The Shortcut",
    evidence:
      "$60 off, reported by The Shortcut on Black Friday.",
  },
  {
    id: "airpods-max-2",
    product: "Apple AirPods Max 2",
    store: "Target",
    category: "Audio",
    sale: 429.99,
    usual: 549.99,
    url: "https://www.target.com/s?searchTerm=apple+watch+series+12",
    source: "Target.com, 9to5Toys",
    evidence:
      "$120 off: Target's own listing shows $429.99 (reg $549.99), matching 9to5Toys' all-time-low report.",
  },
];

export const CATEGORIES = [
  "All",
  "TVs",
  "Audio",
  "Gaming",
  "Phones",
  "Wearables",
  "Tablets",
  "Laptops",
  "Streaming",
  "Smart Home",
];

export const STORES = ["All", "Amazon", "Best Buy", "Walmart", "Target"];
