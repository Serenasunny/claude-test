/* ========== Product Data ========== */
var PRODUCTS = [
  {
    id: 1,
    name: '无线蓝牙耳机 Pro',
    price: 299,
    originalPrice: 499,
    category: 'electronics',
    image: '🎧',
    rating: 4.8,
    reviews: 1256,
    description: '高品质无线蓝牙耳机，支持主动降噪，续航长达 30 小时。舒适的入耳式设计，适合运动和日常使用。',
    tags: ['featured', 'hot'],
    stock: 86
  },
  {
    id: 2,
    name: '智能手表 S9',
    price: 1299,
    originalPrice: 1599,
    category: 'electronics',
    image: '⌚',
    rating: 4.7,
    reviews: 832,
    description: '全新一代智能手表，支持血氧检测、心率监测、GPS 定位。IP68 防水，适合各种运动场景。',
    tags: ['featured', 'new'],
    stock: 45
  },
  {
    id: 3,
    name: '轻薄羽绒服',
    price: 459,
    originalPrice: 699,
    category: 'clothing',
    image: '🧥',
    rating: 4.6,
    reviews: 2103,
    description: '90%白鹅绒填充，轻薄保暖，可收纳便携。防风防水面料，时尚百搭。',
    tags: ['featured', 'hot'],
    stock: 120
  },
  {
    id: 4,
    name: '纯棉休闲T恤',
    price: 89,
    originalPrice: 129,
    category: 'clothing',
    image: '👕',
    rating: 4.5,
    reviews: 3456,
    description: '100%精梳棉面料，柔软亲肤透气。简约时尚设计，多色可选。',
    tags: ['new'],
    stock: 500
  },
  {
    id: 5,
    name: '北欧简约台灯',
    price: 168,
    originalPrice: 238,
    category: 'home',
    image: '💡',
    rating: 4.9,
    reviews: 678,
    description: '三色调光，无频闪护眼。北欧简约设计，USB 充电，适合书房卧室。',
    tags: ['featured', 'new'],
    stock: 200
  },
  {
    id: 6,
    name: '保湿精华液 30ml',
    price: 198,
    originalPrice: 298,
    category: 'beauty',
    image: '✨',
    rating: 4.8,
    reviews: 1890,
    description: '玻尿酸深层补水精华，温和不刺激，适合所有肤质。改善干燥、细纹。',
    tags: ['featured'],
    stock: 300
  },
  {
    id: 7,
    name: '便携式充电宝 20000mAh',
    price: 129,
    originalPrice: 199,
    category: 'electronics',
    image: '🔋',
    rating: 4.6,
    reviews: 4521,
    description: '20000mAh 大容量，支持 PD 快充 22.5W。轻薄便携，双口同时输出。',
    tags: ['hot'],
    stock: 180
  },
  {
    id: 8,
    name: '真丝围巾',
    price: 239,
    originalPrice: 399,
    category: 'clothing',
    image: '🧣',
    rating: 4.7,
    reviews: 567,
    description: '100%桑蚕丝材质，细腻柔滑。精美印花设计，送礼自用皆宜。',
    tags: ['new'],
    stock: 75
  },
  {
    id: 9,
    name: '智能香薰机',
    price: 219,
    originalPrice: 329,
    category: 'home',
    image: '🌿',
    rating: 4.5,
    reviews: 892,
    description: '超声波雾化，静音运行。APP 智能控制，定时开关。附赠精油小样。',
    tags: ['new'],
    stock: 150
  },
  {
    id: 10,
    name: '防晒霜 SPF50+',
    price: 128,
    originalPrice: 178,
    category: 'beauty',
    image: '☀️',
    rating: 4.4,
    reviews: 2345,
    description: '物理+化学双重防晒，SPF50+ PA++++。清爽不油腻，成膜快，适合日常通勤。',
    tags: ['hot'],
    stock: 400
  },
  {
    id: 11,
    name: '机械键盘 Cherry 轴',
    price: 449,
    originalPrice: 599,
    category: 'electronics',
    image: '⌨️',
    rating: 4.9,
    reviews: 1023,
    description: 'Cherry MX 轴体，87 键紧凑布局。RGB 背光，PBT 键帽。适合办公和游戏。',
    tags: ['featured'],
    stock: 60
  },
  {
    id: 12,
    name: '陶瓷咖啡杯套装',
    price: 79,
    originalPrice: 119,
    category: 'home',
    image: '☕',
    rating: 4.3,
    reviews: 1567,
    description: '优质陶瓷材质，简约北欧风设计。套装含 2 杯 2 碟，适合家用或送礼。',
    tags: ['new'],
    stock: 250
  }
];

/* ========== Cart (localStorage) ========== */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem('shopease_cart')) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('shopease_cart', JSON.stringify(cart));
}

function addToCart(productId, quantity) {
  quantity = quantity || 1;
  var cart = getCart();
  var existing = cart.find(function(item) { return item.id === productId; });
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ id: productId, quantity: quantity });
  }
  saveCart(cart);
  updateCartCount();
  showToast('已加入购物车');
}

function removeFromCart(productId) {
  var cart = getCart().filter(function(item) { return item.id !== productId; });
  saveCart(cart);
  updateCartCount();
}

function updateCartItemQuantity(productId, quantity) {
  var cart = getCart();
  var item = cart.find(function(i) { return i.id === productId; });
  if (item) {
    item.quantity = Math.max(1, quantity);
    saveCart(cart);
  }
}

function getCartTotal() {
  var cart = getCart();
  var total = 0;
  cart.forEach(function(item) {
    var product = getProductById(item.id);
    if (product) {
      total += product.price * item.quantity;
    }
  });
  return total;
}

function getCartItemCount() {
  var cart = getCart();
  var count = 0;
  cart.forEach(function(item) { count += item.quantity; });
  return count;
}

function updateCartCount() {
  var els = document.querySelectorAll('#cartCount');
  var count = getCartItemCount();
  els.forEach(function(el) { el.textContent = count; });
}

/* ========== Product Helpers ========== */
function getProductById(id) {
  return PRODUCTS.find(function(p) { return p.id === id; });
}

function getProductsByTag(tag) {
  return PRODUCTS.filter(function(p) { return p.tags.indexOf(tag) !== -1; });
}

function getProductsByCategory(category) {
  if (!category || category === 'all') return PRODUCTS;
  return PRODUCTS.filter(function(p) { return p.category === category; });
}

function getRelatedProducts(productId, limit) {
  limit = limit || 4;
  var product = getProductById(productId);
  if (!product) return PRODUCTS.slice(0, limit);
  return PRODUCTS.filter(function(p) {
    return p.id !== productId && p.category === product.category;
  }).slice(0, limit);
}

/* ========== Render Helpers ========== */
function renderStars(rating) {
  var full = Math.floor(rating);
  var half = rating % 1 >= 0.5 ? 1 : 0;
  var empty = 5 - full - half;
  var html = '';
  for (var i = 0; i < full; i++) html += '★';
  for (var j = 0; j < half; j++) html += '★';
  for (var k = 0; k < empty; k++) html += '☆';
  return html;
}

function renderProductCard(product) {
  var badge = '';
  if (product.tags.indexOf('hot') !== -1) {
    badge = '<span class="product-badge">热卖</span>';
  } else if (product.tags.indexOf('new') !== -1) {
    badge = '<span class="product-badge new">新品</span>';
  }

  var originalPriceHtml = '';
  if (product.originalPrice && product.originalPrice > product.price) {
    originalPriceHtml = '<span class="price-original">¥' + product.originalPrice + '</span>';
  }

  return '<div class="product-card">' +
    '<div class="product-card-image">' + badge + product.image + '</div>' +
    '<div class="product-card-body">' +
      '<h3 class="product-card-title"><a href="product-detail.html?id=' + product.id + '">' + product.name + '</a></h3>' +
      '<div class="product-card-price">' +
        '<span class="price-current">¥' + product.price + '</span>' +
        originalPriceHtml +
      '</div>' +
      '<div class="product-card-footer">' +
        '<span class="product-rating">' + renderStars(product.rating) + ' ' + product.rating + '</span>' +
        '<button class="btn btn-sm btn-primary" onclick="addToCart(' + product.id + ')">加入购物车</button>' +
      '</div>' +
    '</div>' +
  '</div>';
}

function renderProductGrid(containerId, products) {
  var container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = products.map(renderProductCard).join('');
}

/* ========== Toast Notification ========== */
function showToast(message, type) {
  type = type || 'success';
  var existing = document.querySelector('.toast');
  if (existing) existing.remove();

  var toast = document.createElement('div');
  toast.className = 'toast ' + type;
  toast.textContent = message;
  document.body.appendChild(toast);

  requestAnimationFrame(function() {
    toast.classList.add('show');
  });

  setTimeout(function() {
    toast.classList.remove('show');
    setTimeout(function() { toast.remove(); }, 300);
  }, 2000);
}

/* ========== URL Params ========== */
function getUrlParam(key) {
  var params = new URLSearchParams(window.location.search);
  return params.get(key);
}

/* ========== Products Page ========== */
function initProductsPage() {
  var category = getUrlParam('category');
  var searchQuery = getUrlParam('q');
  var products = PRODUCTS.slice();

  // Apply URL category filter
  if (category) {
    products = getProductsByCategory(category);
    var checkboxes = document.querySelectorAll('.filter-category');
    checkboxes.forEach(function(cb) {
      if (cb.value === category) cb.checked = true;
    });
    var categoryNames = {
      electronics: '数码电子',
      clothing: '服饰鞋包',
      home: '家居生活',
      beauty: '美妆护肤'
    };
    var title = categoryNames[category] || '全部商品';
    document.getElementById('pageTitle').textContent = title;
    document.getElementById('breadcrumbCurrent').textContent = title;
  }

  // Apply search
  if (searchQuery) {
    var q = searchQuery.toLowerCase();
    products = products.filter(function(p) {
      return p.name.toLowerCase().indexOf(q) !== -1 ||
             p.description.toLowerCase().indexOf(q) !== -1;
    });
    document.getElementById('pageTitle').textContent = '搜索: ' + searchQuery;
    document.getElementById('breadcrumbCurrent').textContent = '搜索结果';
  }

  renderFilteredProducts(products);

  // Filter events
  document.querySelectorAll('.filter-category').forEach(function(cb) {
    cb.addEventListener('change', applyFilters);
  });

  document.getElementById('priceFilterBtn').addEventListener('click', applyFilters);

  document.getElementById('sortSelect').addEventListener('change', applyFilters);

  // Search
  var searchBtn = document.getElementById('searchBtn');
  var searchInput = document.getElementById('searchInput');
  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', function() {
      var q = searchInput.value.trim();
      if (q) window.location.href = 'products.html?q=' + encodeURIComponent(q);
    });
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        var q = searchInput.value.trim();
        if (q) window.location.href = 'products.html?q=' + encodeURIComponent(q);
      }
    });
  }
}

function applyFilters() {
  var selectedCategories = [];
  document.querySelectorAll('.filter-category:checked').forEach(function(cb) {
    selectedCategories.push(cb.value);
  });

  var priceMin = parseFloat(document.getElementById('priceMin').value) || 0;
  var priceMax = parseFloat(document.getElementById('priceMax').value) || Infinity;
  var sortBy = document.getElementById('sortSelect').value;

  var products = PRODUCTS.slice();

  // Category filter
  if (selectedCategories.length > 0) {
    products = products.filter(function(p) {
      return selectedCategories.indexOf(p.category) !== -1;
    });
  }

  // Price filter
  products = products.filter(function(p) {
    return p.price >= priceMin && p.price <= priceMax;
  });

  // Sort
  if (sortBy === 'price-asc') {
    products.sort(function(a, b) { return a.price - b.price; });
  } else if (sortBy === 'price-desc') {
    products.sort(function(a, b) { return b.price - a.price; });
  } else if (sortBy === 'rating') {
    products.sort(function(a, b) { return b.rating - a.rating; });
  }

  renderFilteredProducts(products);
}

function renderFilteredProducts(products) {
  document.getElementById('resultCount').textContent = '共 ' + products.length + ' 件商品';
  renderProductGrid('productList', products);
}

/* ========== Product Detail Page ========== */
function initProductDetailPage() {
  var productId = parseInt(getUrlParam('id'));
  var product = getProductById(productId);

  if (!product) {
    document.getElementById('productDetail').innerHTML =
      '<div style="text-align:center;padding:60px"><h2>商品不存在</h2><p><a href="products.html">返回商品列表</a></p></div>';
    return;
  }

  document.title = product.name + ' - ShopEase';
  document.getElementById('breadcrumbProduct').textContent = product.name;

  var discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  var originalHtml = product.originalPrice
    ? '<span class="price-original">¥' + product.originalPrice + '</span><span style="font-size:0.85rem;color:var(--success);margin-left:8px">省 ' + (product.originalPrice - product.price) + ' 元</span>'
    : '';

  document.getElementById('productDetail').innerHTML =
    '<div class="product-gallery">' + product.image + '</div>' +
    '<div class="product-info">' +
      '<h1>' + product.name + '</h1>' +
      '<div class="price-section">' +
        '<span class="price-current">¥' + product.price + '</span>' +
        originalHtml +
      '</div>' +
      '<div class="product-meta">' +
        '<p>评分: <span class="product-rating">' + renderStars(product.rating) + ' ' + product.rating + '</span> (' + product.reviews + ' 条评价)</p>' +
        '<p>库存: ' + product.stock + ' 件</p>' +
        '<p>分类: ' + getCategoryName(product.category) + '</p>' +
      '</div>' +
      '<div class="product-description"><p>' + product.description + '</p></div>' +
      '<div class="quantity-selector">' +
        '<button onclick="changeQuantity(-1)">−</button>' +
        '<input type="number" id="quantityInput" value="1" min="1" max="' + product.stock + '">' +
        '<button onclick="changeQuantity(1)">+</button>' +
      '</div>' +
      '<div class="product-actions">' +
        '<button class="btn btn-primary btn-lg" onclick="addToCart(' + product.id + ', getSelectedQuantity())">加入购物车</button>' +
        '<button class="btn btn-secondary btn-lg" onclick="buyNow(' + product.id + ')">立即购买</button>' +
      '</div>' +
    '</div>';

  // Related products
  var related = getRelatedProducts(productId, 4);
  if (related.length < 4) {
    var extra = PRODUCTS.filter(function(p) {
      return p.id !== productId && !related.find(function(r) { return r.id === p.id; });
    }).slice(0, 4 - related.length);
    related = related.concat(extra);
  }
  renderProductGrid('relatedProducts', related);
}

function getCategoryName(cat) {
  var names = {
    electronics: '数码电子',
    clothing: '服饰鞋包',
    home: '家居生活',
    beauty: '美妆护肤'
  };
  return names[cat] || cat;
}

function changeQuantity(delta) {
  var input = document.getElementById('quantityInput');
  var val = parseInt(input.value) + delta;
  var max = parseInt(input.max) || 999;
  input.value = Math.max(1, Math.min(val, max));
}

function getSelectedQuantity() {
  var input = document.getElementById('quantityInput');
  return input ? parseInt(input.value) || 1 : 1;
}

function buyNow(productId) {
  addToCart(productId, getSelectedQuantity());
  window.location.href = 'checkout.html';
}

/* ========== Cart Page ========== */
function initCartPage() {
  renderCart();
}

function renderCart() {
  var cart = getCart();
  var container = document.getElementById('cartPage');

  if (cart.length === 0) {
    container.innerHTML =
      '<div class="cart-empty">' +
        '<p style="font-size:4rem;margin-bottom:16px">🛒</p>' +
        '<p>购物车是空的</p>' +
        '<a href="products.html" class="btn btn-primary">去逛逛</a>' +
      '</div>';
    return;
  }

  var rows = '';
  var subtotal = 0;

  cart.forEach(function(item) {
    var product = getProductById(item.id);
    if (!product) return;
    var itemTotal = product.price * item.quantity;
    subtotal += itemTotal;

    rows +=
      '<tr>' +
        '<td>' +
          '<div class="cart-item-info">' +
            '<div class="cart-item-thumb">' + product.image + '</div>' +
            '<div class="cart-item-name"><a href="product-detail.html?id=' + product.id + '">' + product.name + '</a></div>' +
          '</div>' +
        '</td>' +
        '<td>¥' + product.price + '</td>' +
        '<td>' +
          '<div class="quantity-selector">' +
            '<button onclick="updateQuantity(' + product.id + ', ' + (item.quantity - 1) + ')">−</button>' +
            '<input type="number" value="' + item.quantity + '" min="1" onchange="updateQuantity(' + product.id + ', parseInt(this.value))">' +
            '<button onclick="updateQuantity(' + product.id + ', ' + (item.quantity + 1) + ')">+</button>' +
          '</div>' +
        '</td>' +
        '<td style="font-weight:600;color:var(--danger)">¥' + itemTotal.toFixed(2) + '</td>' +
        '<td><button class="btn btn-sm btn-danger" onclick="removeItem(' + product.id + ')">删除</button></td>' +
      '</tr>';
  });

  var shipping = subtotal >= 299 ? 0 : 15;
  var total = subtotal + shipping;

  container.innerHTML =
    '<table class="cart-table">' +
      '<thead><tr><th>商品</th><th>单价</th><th>数量</th><th>小计</th><th>操作</th></tr></thead>' +
      '<tbody>' + rows + '</tbody>' +
    '</table>' +
    '<div class="cart-summary">' +
      '<div class="cart-summary-box">' +
        '<h3>订单摘要</h3>' +
        '<div class="summary-row"><span>商品小计</span><span>¥' + subtotal.toFixed(2) + '</span></div>' +
        '<div class="summary-row"><span>运费</span><span>' + (shipping === 0 ? '免运费' : '¥' + shipping.toFixed(2)) + '</span></div>' +
        '<div class="summary-row total"><span>合计</span><span>¥' + total.toFixed(2) + '</span></div>' +
        '<button class="btn btn-primary btn-block" style="margin-top:16px" onclick="window.location.href=\'checkout.html\'">去结算</button>' +
      '</div>' +
    '</div>';
}

function updateQuantity(productId, quantity) {
  if (quantity < 1) {
    removeItem(productId);
    return;
  }
  updateCartItemQuantity(productId, quantity);
  renderCart();
  updateCartCount();
}

function removeItem(productId) {
  removeFromCart(productId);
  renderCart();
}

/* ========== Checkout Page ========== */
function initCheckoutPage() {
  renderOrderSummary();

  // Payment method selection
  document.querySelectorAll('.payment-option').forEach(function(option) {
    option.addEventListener('click', function() {
      document.querySelectorAll('.payment-option').forEach(function(o) {
        o.classList.remove('selected');
      });
      this.classList.add('selected');
      this.querySelector('input[type="radio"]').checked = true;
    });
  });
}

function renderOrderSummary() {
  var cart = getCart();
  var container = document.getElementById('orderSummary');

  if (cart.length === 0) {
    container.innerHTML = '<p>购物车为空，<a href="products.html">去选购</a></p>';
    return;
  }

  var itemsHtml = '';
  var subtotal = 0;

  cart.forEach(function(item) {
    var product = getProductById(item.id);
    if (!product) return;
    var itemTotal = product.price * item.quantity;
    subtotal += itemTotal;
    itemsHtml +=
      '<div class="order-item">' +
        '<span class="order-item-name">' + product.image + ' ' + product.name + ' x' + item.quantity + '</span>' +
        '<span>¥' + itemTotal.toFixed(2) + '</span>' +
      '</div>';
  });

  var shipping = subtotal >= 299 ? 0 : 15;
  var total = subtotal + shipping;

  container.innerHTML =
    '<h2>订单摘要</h2>' +
    itemsHtml +
    '<hr style="margin:16px 0;border:none;border-top:1px solid var(--border)">' +
    '<div class="summary-row"><span>商品小计</span><span>¥' + subtotal.toFixed(2) + '</span></div>' +
    '<div class="summary-row"><span>运费</span><span>' + (shipping === 0 ? '免运费' : '¥' + shipping.toFixed(2)) + '</span></div>' +
    '<div class="summary-row total"><span>应付总额</span><span>¥' + total.toFixed(2) + '</span></div>' +
    '<button class="btn btn-primary btn-block btn-lg" style="margin-top:20px" onclick="placeOrder()">提交订单</button>';
}

function placeOrder() {
  var name = document.getElementById('name').value.trim();
  var phone = document.getElementById('phone').value.trim();
  var address = document.getElementById('address').value.trim();

  if (!name || !phone || !address) {
    showToast('请填写完整的收货信息', '');
    return;
  }

  // Simulate order placement
  var orderId = 'SE' + Date.now().toString(36).toUpperCase();
  localStorage.removeItem('shopease_cart');
  updateCartCount();

  document.querySelector('.checkout-layout').innerHTML =
    '<div style="text-align:center;padding:60px;grid-column:1/-1">' +
      '<p style="font-size:4rem;margin-bottom:16px">✅</p>' +
      '<h2>订单提交成功！</h2>' +
      '<p style="margin:16px 0;color:var(--text-light)">订单号: ' + orderId + '</p>' +
      '<p style="margin-bottom:24px;color:var(--text-light)">我们会尽快为您安排发货，感谢您的购买！</p>' +
      '<a href="index.html" class="btn btn-primary">返回首页</a>' +
    '</div>';
}

/* ========== Global Search (for homepage) ========== */
document.addEventListener('DOMContentLoaded', function() {
  var searchBtn = document.getElementById('searchBtn');
  var searchInput = document.getElementById('searchInput');
  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', function() {
      var q = searchInput.value.trim();
      if (q) window.location.href = 'products.html?q=' + encodeURIComponent(q);
    });
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        var q = searchInput.value.trim();
        if (q) window.location.href = 'products.html?q=' + encodeURIComponent(q);
      }
    });
  }
});
