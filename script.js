// ==========================================
// 1. إعدادات المتجر والحالة العامة
// ==========================================
const STORE_NAME = "Turky Store";
const STORE_WHATSAPP_NUMBER = "201028395902"; // Change the number to the owner's number in international format without +

let activeCategory = "all";
const slideIndexes = {};
const selectedSizes = {};
let favorites = JSON.parse(localStorage.getItem("turky_favs") || "[]");

// منتجات جاهزة بصور وتفاصيل ووصف وسعر قديم وجديد ومقاسات
const productsData = [
  {
    id: 1,
    title: "جاكيت بامب منفوخ مقاوم للماء - زيتي",
    category: "Jackets",
    arCategory: "جاكيت",
    price: 950,
    oldPrice: 1200,
    express: true,
    sizes: ["M", "L", "XL", "XXL"],
    description: "جاكيت بامب منفوخ خامة مقاومة للماء والرياح مع بطانة داخلية دافئة وقصة مريحة للشتاء.",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 2,
    title: "هودي أوفر سايز قطن ميلتون ثقيل - أسود",
    category: "Hoodies",
    arCategory: "هودي",
    price: 550,
    oldPrice: 700,
    express: true,
    sizes: ["M", "L", "XL", "XXL"],
    description: "هودي أوفر سايز خامة قطن ميلتون تقيل مبطن ناعم، ثبات عالي في اللون والشكل ومريح في اللبس.",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 3,
    title: "بلوفر تريكو صوف ناعم برقبة دائرية - كحلي",
    category: "Knitwear",
    arCategory: "تريكو",
    price: 420,
    oldPrice: 520,
    express: false,
    sizes: ["M", "L", "XL"],
    description: "بلوفر تريكو صوف ناعم برقبة دائرية محبوك بعناية، مناسب للإطلالات اليومية والكاجوال.",
    images: [
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 4,
    title: "بنطلون كارجو سليم فيت بجيوب جانبية - بيج",
    category: "Pants",
    arCategory: "بناطيل",
    price: 480,
    oldPrice: 600,
    express: true,
    sizes: ["30", "32", "34", "36"],
    description: "بنطلون كارجو سليم فيت بجيوب جانبية عملية وخامة قطنية مرنة مريحة للحركة اليومية.",
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 5,
    title: "تريكو هاف كول مضلع خامة تركي - جملي",
    category: "Knitwear",
    arCategory: "تريكو",
    price: 450,
    oldPrice: 560,
    express: true,
    sizes: ["M", "L", "XL"],
    description: "تريكو هاف كول مضلع خامة تركي ناعمة بتفاصيل أنيقة وملمس مريح طوال اليوم.",
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 6,
    title: "بنطلون جينز وايد ليج عصري - أزرق غامق",
    category: "Pants",
    arCategory: "بناطيل",
    price: 530,
    oldPrice: 680,
    express: true,
    sizes: ["30", "32", "34", "36"],
    description: "بنطلون جينز وايد ليج بقصة واسعة عصرية وخامة دنيم متينة مناسبة للخروج اليومي.",
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 7,
    title: "هودي كاجوال قطن ناعم - رمادي فاتح",
    category: "Hoodies",
    arCategory: "هودي",
    price: 620,
    oldPrice: 750,
    express: false,
    sizes: ["M", "L", "XL"],
    description: "هودي كاجوال بقصة مريحة وخامة قطنية ناعمة مع كابوت مزدوج وجيب أمامي واسع.",
    images: [
      "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 8,
    title: "جاكيت جلد كاجوال عصري - بني",
    category: "Jackets",
    arCategory: "جاكيت",
    price: 990,
    oldPrice: 1250,
    express: true,
    sizes: ["M", "L", "XL"],
    description: "جاكيت كاجوال أنيق بتفاصيل عصرية وخامة متينة يمنح مظهراً مميزاً في السهرات والطلعات.",
    images: [
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80"
    ]
  }
];

// خريطة توحيد أسماء الأقسام بين الإنجليزي والعربي
const CATEGORY_MAP = {
  all: "all",
  hoodies: "Hoodies",
  "هودي": "Hoodies",
  jackets: "Jackets",
  "جاكيت": "Jackets",
  pants: "Pants",
  "بناطيل": "Pants",
  knitwear: "Knitwear",
  "تريكو": "Knitwear"
};

function normalizeCategory(cat) {
  if (!cat) return "all";
  const key = String(cat).trim().toLowerCase();
  return CATEGORY_MAP[key] || cat;
}

// ==========================================
// 2. معالجة الصور وبناء رسالة الواتساب
// ==========================================
function resolveImageUrl(imgPath) {
  if (!imgPath || typeof imgPath !== "string") return "";
  const clean = imgPath.trim();
  if (!clean) return "";
  if (clean.startsWith("http://") || clean.startsWith("https://")) {
    return clean;
  }
  const origin = window.location.origin && window.location.origin !== "null"
    ? window.location.origin
    : "";
  return origin ? `${origin}/${clean.replace(/^\/+/, "")}` : clean;
}

function getProductImages(product) {
  const raw = Array.isArray(product.images) && product.images.length > 0
    ? product.images
    : (product.image ? [product.image] : []);
  return raw.map(resolveImageUrl).filter(Boolean);
}

function getActiveProductImage(product) {
  const imgs = getProductImages(product);
  if (imgs.length === 0) return "";
  const idx = slideIndexes[product.id] || 0;
  return imgs[idx % imgs.length];
}

function buildWhatsappMessage(product) {
  const sizes = Array.isArray(product.sizes) && product.sizes.length > 0
    ? product.sizes
    : ["M", "L", "XL"];
  const chosenSize = selectedSizes[product.id] || sizes[0];
  const currentImg = getActiveProductImage(product);
  const categoryLabel = product.arCategory || product.category || "عام";
  const descText = product.description || "لا يوجد وصف إضافي";

  return (
    `مرحباً ${STORE_NAME}، أرغب في طلب هذا المنتج:\n` +
    `• المنتج: ${product.title}\n` +
    `• القسم: ${categoryLabel}\n` +
    `• المقاس: ${chosenSize}\n` +
    `• السعر: ${product.price} ج.م\n` +
    `• الوصف: ${descText}` +
    (currentImg ? `\n• صورة المنتج: ${currentImg}` : "")
  );
}

function getProductWhatsappLink(product) {
  const msg = buildWhatsappMessage(product);
  return `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

// ==========================================
// 3. عرض المنتجات والفلترة والسلايدر
// ==========================================
function getFilteredProducts() {
  const norm = normalizeCategory(activeCategory);
  if (norm === "all") return productsData;
  return productsData.filter((p) => normalizeCategory(p.category) === norm);
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const counter = document.getElementById("itemsCounter");
  const titleEl = document.getElementById("currentCategoryTitle");

  const items = getFilteredProducts();
  const normCat = normalizeCategory(activeCategory);

  if (counter) {
    counter.textContent = `${items.length} pieces`;
  }

  if (titleEl) {
    titleEl.textContent = normCat === "all" ? "All Products" : normCat;
  }

  if (!grid) return;

  if (items.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; padding: 30px; color: #64748b; font-weight: 700;">لا توجد منتجات في هذا القسم حالياً.</p>`;
    return;
  }

  grid.innerHTML = items
    .map((product) => {
      const imgs = getProductImages(product);
      const currentIdx = slideIndexes[product.id] || 0;
      const activeImg = imgs[currentIdx % imgs.length] || "";
      const isFav = favorites.includes(product.id);
      const waLink = getProductWhatsappLink(product);

      const dotsHtml =
        imgs.length > 1
          ? `<div class="slider-dots">
              ${imgs.map((_, i) => `<span class="dot ${i === currentIdx % imgs.length ? "active" : ""}"></span>`).join("")}
            </div>`
          : "";

      const arrowsHtml =
        imgs.length > 1
          ? `<button type="button" class="slider-arrow prev-arrow" aria-label="الصورة السابقة" onclick="changeCardSlide(${product.id}, -1, event)"><i class="fa-solid fa-chevron-right"></i></button>
             <button type="button" class="slider-arrow next-arrow" aria-label="الصورة التالية" onclick="changeCardSlide(${product.id}, 1, event)"><i class="fa-solid fa-chevron-left"></i></button>`
          : "";

      return `
        <article class="product-card" data-id="${product.id}">
          <div class="image-slider-box" onclick="openProductModal(${product.id})">
            <img class="product-img" id="card-img-${product.id}" src="${activeImg}" alt="${product.title}" loading="lazy">
            <span class="card-badge">${product.category}</span>
            <button
              type="button"
              class="card-fav-btn ${isFav ? "active" : ""}"
              aria-label="إضافة للمفضلة"
              onclick="toggleFavorite(${product.id}, event)"
            >
              <i class="${isFav ? "fa-solid" : "fa-regular"} fa-heart"></i>
            </button>
            ${arrowsHtml}
            ${dotsHtml}
          </div>

          <div class="card-details">
            <h3 class="product-title" onclick="openProductModal(${product.id})">${product.title}</h3>
            <div class="price-row">
              <span class="current-price">${product.price} <small>ج.م</small></span>
              ${product.oldPrice ? `<span class="old-price">${product.oldPrice} ج.م</span>` : ""}
            </div>
            <div class="card-footer-meta">
              ${product.express ? `<span class="express-tag">توصيل سريع</span>` : `<span></span>`}
              <a
                class="card-wa-btn"
                href="${waLink}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i class="fa-brands fa-whatsapp"></i> اطلب
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

window.changeCardSlide = function (productId, step, event) {
  if (event) event.stopPropagation();
  const product = productsData.find((p) => p.id === productId);
  if (!product) return;
  const imgs = getProductImages(product);
  if (imgs.length <= 1) return;

  const current = slideIndexes[productId] || 0;
  slideIndexes[productId] = (current + step + imgs.length) % imgs.length;
  renderProducts();
};

window.filterCategory = function (cat) {
  activeCategory = normalizeCategory(cat);

  document.querySelectorAll("#quickPills .pill").forEach((pill) => {
    const pillCat = normalizeCategory(pill.getAttribute("data-cat"));
    pill.classList.toggle("active", pillCat === activeCategory);
  });

  document.querySelectorAll("#categoryList li").forEach((li) => {
    const liCat = normalizeCategory(li.getAttribute("data-cat"));
    li.classList.toggle("active", liCat === activeCategory);
  });

  renderProducts();
};

function initFilters() {
  const quickPills = document.getElementById("quickPills");
  if (quickPills) {
    quickPills.addEventListener("click", (e) => {
      const btn = e.target.closest(".pill[data-cat]");
      if (!btn) return;
      filterCategory(btn.getAttribute("data-cat"));
    });
  }

  const categoryList = document.getElementById("categoryList");
  if (categoryList) {
    categoryList.addEventListener("click", (e) => {
      const li = e.target.closest("li[data-cat]");
      if (!li) return;
      filterCategory(li.getAttribute("data-cat"));
      closeAllDrawers();
    });
  }
}

// ==========================================
// 4. المفضلة (Favorites)
// ==========================================
function saveFavorites() {
  localStorage.setItem("turky_favs", JSON.stringify(favorites));
  updateFavoritesUI();
}

window.toggleFavorite = function (productId, event) {
  if (event) event.stopPropagation();
  const idx = favorites.indexOf(productId);
  if (idx > -1) {
    favorites.splice(idx, 1);
  } else {
    favorites.push(productId);
  }
  saveFavorites();
  renderProducts();
};

function updateFavoritesUI() {
  const badge = document.getElementById("favCount");
  const headerHeart = document.getElementById("headerHeartIcon");
  const container = document.getElementById("favItemsContainer");

  if (badge) {
    badge.textContent = favorites.length;
  }

  if (headerHeart) {
    headerHeart.className = favorites.length > 0 ? "fa-solid fa-heart" : "fa-regular fa-heart";
    headerHeart.style.color = favorites.length > 0 ? "#e63946" : "";
  }

  if (!container) return;

  const favProducts = productsData.filter((p) => favorites.includes(p.id));
  if (favProducts.length === 0) {
    container.innerHTML = `
      <div class="empty-fav">
        <i class="fa-regular fa-heart"></i>
        <p>لا توجد منتجات في المفضلة حالياً</p>
      </div>
    `;
    return;
  }

  container.innerHTML = favProducts
    .map((p) => {
      const img = getProductImages(p)[0] || "";
      return `
        <div class="fav-item-card">
          <img src="${img}" alt="${p.title}" onclick="openProductModal(${p.id}); closeAllDrawers();" style="cursor:pointer;">
          <div class="fav-item-info">
            <h4 onclick="openProductModal(${p.id}); closeAllDrawers();" style="cursor:pointer;">${p.title}</h4>
            <span>${p.price} ج.م</span>
          </div>
          <button type="button" class="remove-fav-btn" aria-label="حذف من المفضلة" onclick="toggleFavorite(${p.id}, event)">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      `;
    })
    .join("");
}

// ==========================================
// 5. القوائم الجانبية (Drawers) و Overlay
// ==========================================
function closeAllDrawers() {
  document.getElementById("categoryDrawer")?.classList.remove("open");
  document.getElementById("favDrawer")?.classList.remove("open");
  document.getElementById("overlay")?.classList.remove("active");
}

function initDrawers() {
  const menuBtn = document.getElementById("menuBtn");
  const favDrawerBtn = document.getElementById("favDrawerBtn");
  const closeCatBtn = document.getElementById("closeCategoryDrawer");
  const closeFavBtn = document.getElementById("closeFavDrawer");
  const overlay = document.getElementById("overlay");

  menuBtn?.addEventListener("click", () => {
    closeAllDrawers();
    document.getElementById("categoryDrawer")?.classList.add("open");
    overlay?.classList.add("active");
  });

  favDrawerBtn?.addEventListener("click", () => {
    closeAllDrawers();
    updateFavoritesUI();
    document.getElementById("favDrawer")?.classList.add("open");
    overlay?.classList.add("active");
  });

  closeCatBtn?.addEventListener("click", closeAllDrawers);
  closeFavBtn?.addEventListener("click", closeAllDrawers);
  overlay?.addEventListener("click", closeAllDrawers);
}

// ==========================================
// 6. نافذة تفاصيل المنتج والمقاسات (Modal)
// ==========================================
window.selectModalSize = function (productId, size, btnEl) {
  selectedSizes[productId] = size;

  const container = document.getElementById("modalSizes");
  if (container) {
    container.querySelectorAll(".size-btn").forEach((b) => b.classList.remove("active"));
  }
  if (btnEl) btnEl.classList.add("active");

  const product = productsData.find((p) => p.id === productId);
  const waBtn = document.querySelector("#modalBody .order-wa-btn");
  if (product && waBtn) {
    waBtn.href = getProductWhatsappLink(product);
  }
};

window.changeModalImage = function (productId, imgIndex, thumbEl) {
  slideIndexes[productId] = imgIndex;
  const product = productsData.find((p) => p.id === productId);
  if (!product) return;

  const imgs = getProductImages(product);
  const mainModalImg = document.getElementById("modalMainImg");
  if (mainModalImg && imgs[imgIndex]) {
    mainModalImg.src = imgs[imgIndex];
  }

  document.querySelectorAll("#modalBody .modal-thumb").forEach((t, idx) => {
    t.classList.toggle("active", idx === imgIndex);
  });

  const waBtn = document.querySelector("#modalBody .order-wa-btn");
  if (waBtn) {
    waBtn.href = getProductWhatsappLink(product);
  }

  renderProducts();
};

window.openProductModal = function (productId) {
  const modal = document.getElementById("productModal");
  const modalBody = document.getElementById("modalBody");
  const modalSizes = document.getElementById("modalSizes");
  const product = productsData.find((p) => p.id === productId);

  if (!modal || !modalBody || !product) return;

  const imgs = getProductImages(product);
  const activeIdx = slideIndexes[product.id] || 0;
  const mainImg = imgs[activeIdx % imgs.length] || "";

  const sizes = Array.isArray(product.sizes) && product.sizes.length > 0
    ? product.sizes
    : ["M", "L", "XL"];
  const chosenSize = selectedSizes[product.id] || sizes[0];
  selectedSizes[product.id] = chosenSize;

  const thumbsHtml =
    imgs.length > 1
      ? `<div class="modal-thumbs">
          ${imgs
            .map(
              (src, i) => `
            <img
              src="${src}"
              alt="${product.title}"
              class="modal-thumb ${i === activeIdx % imgs.length ? "active" : ""}"
              onclick="changeModalImage(${product.id}, ${i}, this)"
            >
          `
            )
            .join("")}
        </div>`
      : "";

  modalBody.innerHTML = `
    <div class="modal-img-wrap">
      <img id="modalMainImg" src="${mainImg}" alt="${product.title}">
    </div>
    ${thumbsHtml}
    <div class="modal-info">
      <h3>${product.title}</h3>
      <p>${product.description || ""}</p>
      <div class="price-row" style="margin-bottom: 12px;">
        <span class="current-price">${product.price} <small>ج.م</small></span>
        ${product.oldPrice ? `<span class="old-price">${product.oldPrice} ج.م</span>` : ""}
      </div>
      <a
        class="order-wa-btn"
        href="${getProductWhatsappLink(product)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i class="fa-brands fa-whatsapp"></i> طلب المنتج عبر واتساب
      </a>
    </div>
  `;

  if (modalSizes) {
    modalSizes.innerHTML = sizes
      .map(
        (sz) => `
        <button
          type="button"
          class="size-btn ${sz === chosenSize ? "active" : ""}"
          onclick="selectModalSize(${product.id}, '${sz}', this)"
        >${sz}</button>
      `
      )
      .join("");
  }

  modal.classList.add("open");
};

window.closeProductModal = function () {
  document.getElementById("productModal")?.classList.remove("open");
};

function initModal() {
  const modal = document.getElementById("productModal");
  const closeBtn = document.getElementById("closeModal");

  closeBtn?.addEventListener("click", closeProductModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeProductModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProductModal();
      closeAllDrawers();
    }
  });
}

// ==========================================
// 7. زر الواتساب العائم والسنة والتشغيل
// ==========================================
function initFloatingWhatsapp() {
  const btn = document.getElementById("floatingWhatsappBtn");
  if (!btn) return;
  const msg = encodeURIComponent(`مرحباً ${STORE_NAME}، أحتاج مساعدة بخصوص المنتجات.`);
  btn.href = `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${msg}`;
}

function initFooterYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initFilters();
  initDrawers();
  initModal();
  initFloatingWhatsapp();
  initFooterYear();
  updateFavoritesUI();
  renderProducts();
});