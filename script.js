// ================= إعدادات رقم الواتساب =================
// ضع رقم واتساب المحل هنا بصيغة دولية بدون علامة + (مثال لمصر: 201012345678)
const STORE_WHATSAPP_NUMBER = "201028395902";
const selectedSizes = {};

function getProductWhatsappLink(product) {
  const chosenSize = selectedSizes[product.id] || (Array.isArray(product.sizes) ? product.sizes[0] : (Array.isArray(product.size) ? product.size[0] : "غير محدد"));
  const message = `مرحباً متجر تركي، أرغب في طلب المنتج التالي:\n- القطعة: ${product.title}\n- القسم: ${product.category}\n- المقاس: ${chosenSize}\n- السعر: ${product.price} ج.م`;
  return `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// تهيئة زر الواتساب العائم
const generalMsg = "مرحباً متجر تركي، أود الاستفسار عن المنتجات المتوفرة.";
document.getElementById('floatingWhatsappBtn').href = `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(generalMsg)}`;

// ================= بيانات المنتجات =================
const productsData = [
  {
    id: 1,
    title: "هودي أوفر سايز قطن ميلتون ثقيل - أسود",
    category: "هودي",
    price: 550,
    oldPrice: 700,
    rating: "4.9",
    sizes: ["S", "M", "L", "XL"],
    description: "هودي شتوي خامة قطن ميلتون عالي الجودة مبطن من الداخل، قصة مريحة وعصرية تناسب الخروجات اليومية.",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 2,
    title: "جاكيت بامب منفوخ مقاوم للماء - زيتي",
    category: "جاكيت",
    price: 950,
    oldPrice: 1200,
    rating: "4.8",
    sizes: ["S", "M", "L", "XL"],
    description: "جاكيت بامب شتوي دافئ جداً ببطانة حرارية وسحاب أمامي متين مع جيوب جانبية بسوستة.",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 3,
    title: "بنطلون كارجو سليم فيت بجيوب جانبية - بيج",
    category: "بناطيل",
    price: 480,
    oldPrice: 600,
    rating: "4.7",
    sizes: ["32", "34", "36", "38"],
    description: "بنطلون كارجو عملي بخامة جبردين قطنية مرنة، مزود بـ 6 جيوب وأستك مريح عند الكاحل.",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 4,
    title: "بلوفر تريكو صوف ناعم رقبة دائرية - كحلي",
    category: "تريكو",
    price: 420,
    oldPrice: 520,
    rating: "4.9",
    sizes: ["S", "M", "L", "XL"],
    description: "بلوفر تريكو محبوك بدقة من خيوط الصوف الناعمة، خفيف الوزن ويوفر دفئاً مثالياً في الشتاء.",
    images: [
      "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 5,
    title: "هودي سادة بغطاء رأس وجيب أمامي - رمادي فاتح",
    category: "هودي",
    price: 510,
    oldPrice: 650,
    rating: "4.6",
    sizes: ["S", "M", "L", "XL"],
    description: "هودي كلاسيكي بلون رمادي هادئ سهل التنسيق مع الجينز أو البناطيل الرياضية.",
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 6,
    title: "جاكيت جينز كلاسيك مبطن فرو - أزرق ثلجي",
    category: "جاكيت",
    price: 890,
    oldPrice: 1100,
    rating: "4.8",
    sizes: ["S", "M", "L", "XL"],
    description: "جاكيت دينيم عصري ببطانة داخلية دافئة وأزرار معدنية متينة لإطلالة كاجوال مميزة.",
    images: [
      "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 7,
    title: "بنطلون جينز وايد ليج عصري - أزرق غامق",
    category: "بناطيل",
    price: 530,
    oldPrice: 680,
    rating: "4.8",
    sizes: ["32", "34", "36", "38"],

    description: "بنطلون جينز بقصة واسعة مريحة وخامة دينيم تركي أصلية ثابتة اللون.",
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 8,
    title: "تريكو هاف كول مضلع خامة تركي - جملي",
    category: "تريكو",
    price: 450,
    oldPrice: 560,
    rating: "5.0",
    sizes: ["S", "M", "L", "XL"],

    description: "تريكو هاف كول أنيق جداً يمكن ارتداؤه بمفرده أو أسفل البليزر والجاكيت.",
    images: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    id: 9,
    title: "بنطلون ميلتون",
    category: "بناطيل",
    price: 650,
    oldPrice: 800,
    rating: "5.0",
    sizes: ["S", "M", "L", "XL"],
    description: "بنطلون جامد جدت",
    images: [
      "1.webp",
      "2.webp"
    ]
  }
];

// ================= حالة التطبيق =================
let currentCategory = 'all';
let favorites = JSON.parse(localStorage.getItem('torky_favorites')) || [];
const currentImageIndex = {};
productsData.forEach(p => currentImageIndex[p.id] = 0);

// ================= عناصر DOM =================
const productsGrid = document.getElementById('productsGrid');
const favCountBadge = document.getElementById('favCount');
const headerHeartIcon = document.getElementById('headerHeartIcon');
const favItemsContainer = document.getElementById('favItemsContainer');
const currentCategoryTitle = document.getElementById('currentCategoryTitle');
const itemsCounter = document.getElementById('itemsCounter');

// القوائم الجانبية
const menuBtn = document.getElementById('menuBtn');
const favDrawerBtn = document.getElementById('favDrawerBtn');
const categoryDrawer = document.getElementById('categoryDrawer');
const favDrawer = document.getElementById('favDrawer');
const overlay = document.getElementById('overlay');

function openDrawer(drawer) {
  drawer.classList.add('open');
  overlay.classList.add('active');
}

function closeAllDrawers() {
  categoryDrawer.classList.remove('open');
  favDrawer.classList.remove('open');
  overlay.classList.remove('active');
}

menuBtn.addEventListener('click', () => openDrawer(categoryDrawer));
favDrawerBtn.addEventListener('click', () => {
  renderFavoritesDrawer();
  openDrawer(favDrawer);
});
document.getElementById('closeCategoryDrawer').addEventListener('click', closeAllDrawers);
document.getElementById('closeFavDrawer').addEventListener('click', closeAllDrawers);
overlay.addEventListener('click', closeAllDrawers);

// ================= عرض المنتجات =================
function renderProducts() {
  const filtered = currentCategory === 'all'
    ? productsData
    : productsData.filter(item => item.category === currentCategory);

  currentCategoryTitle.textContent = currentCategory === 'all' ? 'جميع المنتجات' : `قسم ${currentCategory}`;
  itemsCounter.textContent = `${filtered.length} قطع`;

  productsGrid.innerHTML = filtered.map(product => {
    const imgIdx = currentImageIndex[product.id] || 0;
    const isFav = favorites.includes(product.id);
    const hasMultipleImages = product.images.length > 1;
    const waLink = getProductWhatsappLink(product);

    return `
      <article class="product-card" data-id="${product.id}">
        <div class="image-slider-box" onclick="openProductModal(${product.id})">
          <span class="card-badge">${product.category}</span>

          <!-- زر القلب لإضافة/إزالة من المفضلة -->
          <button class="card-fav-btn ${isFav ? 'active' : ''}"
                  onclick="event.stopPropagation(); toggleFavorite(${product.id})"
                  aria-label="إضافة للمفضلة">
            <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>

          <!-- صورة المنتج -->
          <img src="${product.images[imgIdx]}" alt="${product.title}" class="product-img" id="img-${product.id}" loading="lazy">

          <!-- أسهم التنقل بين صور المنتج مثل تطبيق نون -->
          ${hasMultipleImages ? `
            <button class="slider-arrow prev-arrow" onclick="event.stopPropagation(); changeSlide(${product.id}, -1)" aria-label="الصورة السابقة">
              <i class="fa-solid fa-chevron-right"></i>
            </button>
            <button class="slider-arrow next-arrow" onclick="event.stopPropagation(); changeSlide(${product.id}, 1)" aria-label="الصورة التالية">
              <i class="fa-solid fa-chevron-left"></i>
            </button>

            <div class="slider-dots" id="dots-${product.id}">
              ${product.images.map((_, idx) => `<span class="dot ${idx === imgIdx ? 'active' : ''}"></span>`).join('')}
            </div>
          ` : ''}
        </div>

        <div class="card-details">
          <h3 class="product-title" onclick="openProductModal(${product.id})">${product.title}</h3>
          <div>
            <div class="price-row">
              <span class="current-price">${product.price} <small>ج.م</small></span>
              ${product.oldPrice ? `<span class="old-price">${product.oldPrice} ج.م</span>` : ''}
            </div>
            <div class="card-footer-meta">
              <span class="express-tag">توصيل سريع</span>
              <a href="${waLink}" target="_blank" class="card-wa-btn" onclick="event.stopPropagation()">
                <i class="fa-brands fa-whatsapp"></i> اطلب
              </a>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');

  attachSwipeListeners();
}

// ================= تقليب صور المنتج بالأسهم =================
window.changeSlide = function(productId, direction) {
  const product = productsData.find(p => p.id === productId);
  if (!product || product.images.length <= 1) return;

  const total = product.images.length;
  currentImageIndex[productId] = (currentImageIndex[productId] + direction + total) % total;

  const imgEl = document.getElementById(`img-${productId}`);
  const dotsEl = document.getElementById(`dots-${productId}`);

  if (imgEl) {
    imgEl.style.opacity = '0.4';
    setTimeout(() => {
      imgEl.src = product.images[currentImageIndex[productId]];
      imgEl.style.opacity = '1';
    }, 100);
  }

  if (dotsEl) {
    const dots = dotsEl.querySelectorAll('.dot');
    dots.forEach((d, idx) => {
      d.classList.toggle('active', idx === currentImageIndex[productId]);
    });
  }
};

// دعم السحب باللمس على الموبايل
function attachSwipeListeners() {
  document.querySelectorAll('.image-slider-box').forEach(box => {
    let startX = 0;
    const id = Number(box.closest('.product-card').dataset.id);

    box.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX;
    }, { passive: true });

    box.addEventListener('touchend', e => {
      const endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      if (Math.abs(diff) > 35) {
        changeSlide(id, diff > 0 ? -1 : 1);
      }
    }, { passive: true });
  });
}

// ================= الفلترة حسب الأقسام =================
window.filterCategory = function(cat) {
  currentCategory = cat;

  document.querySelectorAll('#categoryList li').forEach(li => {
    li.classList.toggle('active', li.dataset.cat === cat);
  });

  document.querySelectorAll('#quickPills .pill').forEach(pill => {
    pill.classList.toggle('active', pill.dataset.cat === cat);
  });

  renderProducts();
  closeAllDrawers();
};

document.querySelectorAll('#categoryList li').forEach(li => {
  li.addEventListener('click', () => filterCategory(li.dataset.cat));
});

document.querySelectorAll('#quickPills .pill').forEach(pill => {
  pill.addEventListener('click', () => filterCategory(pill.dataset.cat));
});

// ================= نظام المفضلة (Favorites) =================
window.toggleFavorite = function(productId) {
  const index = favorites.indexOf(productId);
  if (index === -1) {
    favorites.push(productId);
  } else {
    favorites.splice(index, 1);
  }

  localStorage.setItem('torky_favorites', JSON.stringify(favorites));
  updateFavoriteUI();
  renderProducts();
  renderFavoritesDrawer();
};

function updateFavoriteUI() {
  favCountBadge.textContent = favorites.length;
  if (favorites.length > 0) {
    headerHeartIcon.classList.remove('fa-regular');
    headerHeartIcon.classList.add('fa-solid');
    headerHeartIcon.style.color = '#e63946';
  } else {
    headerHeartIcon.classList.remove('fa-solid');
    headerHeartIcon.classList.add('fa-regular');
    headerHeartIcon.style.color = '#000000';
  }
}

function renderFavoritesDrawer() {
  if (favorites.length === 0) {
    favItemsContainer.innerHTML = `
      <div class="empty-fav">
        <i class="fa-regular fa-heart"></i>
        <p>قائمة المفضلة فارغة حالياً</p>
        <small>اضغط على علامة القلب بجانب أي قطعة لحفظها هنا</small>
      </div>
    `;
    return;
  }

  const favProducts = productsData.filter(p => favorites.includes(p.id));
  favItemsContainer.innerHTML = favProducts.map(item => `
    <div class="fav-item-card">
      <img src="${item.images[0]}" alt="${item.title}">
      <div class="fav-item-info">
        <h4>${item.title}</h4>
        <span>${item.price} ج.م</span>
      </div>
      <button class="remove-fav-btn" onclick="toggleFavorite(${item.id})" title="حذف">
        <i class="fa-solid fa-trash-can"></i>
      </button>
    </div>
  `).join('');
}

// ================= نافذة تفاصيل المنتج =================
const productModal = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');

window.selectModalSize = function(productId, size, btnEl) {
  selectedSizes[productId] = size;
  const container = btnEl.parentElement;
  if (container) {
    container.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('active'));
  }
  btnEl.classList.add('active');

  const product = productsData.find(p => p.id === productId);
  const waBtn = modalBody.querySelector('.order-wa-btn');
  if (product && waBtn) {
    waBtn.href = getProductWhatsappLink(product);
  }
};

window.openProductModal = function(productId) {
  const product = productsData.find(p => p.id === productId);
  if (!product) return;

  const waUrl = getProductWhatsappLink(product);
  const sizesList = Array.isArray(product.sizes) && product.sizes.length
    ? product.sizes
    : (Array.isArray(product.size) && product.size.length ? product.size : ['S', 'M', 'L', 'XL']);

  modalBody.innerHTML = `
    <div class="modal-img-wrap">
      <img src="${product.images[0]}" id="modalMainImg" alt="${product.title}">
    </div>
    <div class="modal-thumbs">
      ${product.images.map((img, i) => `
        <img src="${img}" class="modal-thumb ${i === 0 ? 'active' : ''}"
             onclick="switchModalImage(this, '${img}')">
      `).join('')}
    </div>
    <div class="modal-info">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <span style="background:#f1f5f9; padding:3px 10px; border-radius:6px; font-size:0.78rem; font-weight:700;">${product.category}</span>
        <span style="font-weight:900; font-size:1.15rem;">${product.price} ج.م</span>
      </div>
      <h3>${product.title}</h3>
      <p>${product.description}</p>
      <div class="sizes-container" id="modalSizes">
        ${sizesList.map(size => `<button type="button" class="size-btn ${selectedSizes[productId] === size ? 'active' : ''}" onclick="selectModalSize(${productId}, '${size}', this)">${size}</button>`).join('')}
      </div>
      <a href="${waUrl}" target="_blank" class="order-wa-btn">
        <i class="fa-brands fa-whatsapp" style="font-size:1.25rem;"></i> اطلب الآن عبر واتساب
      </a>
    </div>
  `;

  productModal.classList.add('open');
};

window.switchModalImage = function(thumbEl, src) {
  document.getElementById('modalMainImg').src = src;
  document.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
  thumbEl.classList.add('active');
};

document.getElementById('closeModal').addEventListener('click', () => {
  productModal.classList.remove('open');
});

productModal.addEventListener('click', (e) => {
  if (e.target === productModal) productModal.classList.remove('open');
});

// ================= تشغيل التطبيق عند التحميل =================
updateFavoriteUI();
renderProducts();

document.getElementById('currentYear').textContent = new Date().getFullYear();
