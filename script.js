const API_BASE = "https://yilanyadorder-backend.onrender.com/api";

// === 限時折扣(台灣時間)===
const SALE_LABEL = "12/29 限時9折";
const SALE_START = Date.parse("2026-12-29T00:00:00+08:00");
const SALE_END   = Date.parse("2026-12-30T00:00:00+08:00");   // 不含
const DISCOUNT_RATE = 0.9;
const SALE_ACTIVE = Date.now() >= SALE_START && Date.now() < SALE_END;
const salePrice = p => (SALE_ACTIVE ? Math.round(p.price * DISCOUNT_RATE) : p.price);

// 🛒 儲存購物車至 localStorage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
}

// 更新購物車紅點
function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  const badge = document.getElementById("cartBadge");
  if (!badge) return;

  if (count > 0) {
    badge.textContent = count;
    badge.style.display = "flex";
  } else {
    badge.style.display = "none";
  }
}

// 初始化購物車紅點標籤
function initCartBadge() {
  const cartBtn = document.querySelector(".cart-btn");
  if (!cartBtn) return;

  // 避免重複插入
  if (!cartBtn.querySelector(".cart-badge")) {
    const badge = document.createElement("span");
    badge.id = "cartBadge";
    badge.className = "cart-badge";
    badge.style.display = "none"; // 初始隱藏
    cartBtn.style.position = "relative"; // 必須，讓 badge 可以定位
    cartBtn.appendChild(badge);
  }
}


// 🛒 加入或更新購物車
function updateCart(id, qty) {
  let cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const found = cart.find(i => i.id === id);

  if (found) {
    // ✅ 已存在商品 → 累加 qty
    found.qty += qty;

    // 若累加後 <= 0，移除該商品
    if (found.qty <= 0) {
      cart = cart.filter(i => i.id !== id);
    }
  } else if (qty > 0) {
    // ✅ 不存在才新增
    cart.push({ id, qty });
  }

  saveCart(cart);
}


// ✅ 定義分組與分類（兩層）
// 需求：顯示兩個主要群組：1. 娃娃 2. 佛光普皂，並保留子分類
const groups = [
{ id:'food', name:'手作', desc:'', categories:[
  { id:1, name:'紫菜酥', startId:36, endId:41, desc:'六種口味,依個人喜好選購' },
  { id:9, name:'手工餅乾', startId:42, endId:44 } ] },
  { id:'sheep', name:'羊年系列', desc:'', categories:[
    { id:2, name:'福羊娃娃', startId:3, endId:11 } ] },
  { id:'keychain', name:'鑰匙圈', desc:'', categories:[
    { id:3, name:'潮流玩具鑰匙圈', startId:12, endId:18 },
    { id:4, name:'小熊維尼系列', startId:19, endId:21 } ] },
  { id:'plush', name:'毛絨娃娃與小夜燈', desc:'', categories:[
    { id:5, name:'小夜燈', startId:22, endId:22, desc:'' },
    { id:6, name:'絨毛娃娃', startId:23, endId:27, desc:'尺寸：13cm' } ] },
  { id:'blocks', name:'積木', desc:'', categories:[
    { id:7, name:'積木', startId:28, endId:35 } ] }
];
const categories = groups.flatMap(g => g.categories);

// 格式：[id, 名稱, 價格, 圖片資料夾/檔名, 說明]
const rows = [
  [3,'鎏金彎角福羊 25cm',299,'sheep/羊年系列_鎏金彎角福羊.jpg','尺寸:25cm'],
  [4,'圍巾福字羊 25cm',299,'sheep/羊年系列_圍巾福字羊.jpg','尺寸:25cm'],
  [5,'錦繡雅吉羊 25cm(藍)',350,'sheep/羊年系列_錦繡雅吉羊_藍.jpg','尺寸:25cm'],
  [6,'錦繡雅吉羊 25cm(橘)',350,'sheep/羊年系列_錦繡雅吉羊_橘.jpg','尺寸:25cm'],
  [7,'錦繡雅吉羊 25cm(紅)',350,'sheep/羊年系列_錦繡雅吉羊_紅.jpg','尺寸:25cm'],
  [8,'錦繡雅吉羊 20cm(藍)',320,'sheep/羊年系列_錦繡雅吉羊_藍.jpg','尺寸:20cm'],
  [9,'錦繡雅吉羊 20cm(橘)',320,'sheep/羊年系列_錦繡雅吉羊_橘.jpg','尺寸:20cm'],
  [10,'錦繡雅吉羊 20cm(紅)',320,'sheep/羊年系列_錦繡雅吉羊_紅.jpg','尺寸:20cm'],
  [11,'紅色羊羊得億 30cm',399,'sheep/羊年系列_紅色羊羊得億.jpeg','尺寸:30cm'],
  [12,'胡迪鑰匙圈',100,'keychain/潮流玩具公仔_胡迪.jpeg','編織款'],
  [13,'蛋頭先生鑰匙圈',100,'keychain/潮流玩具公仔_蛋頭先生.jpeg','編織款'],
  [14,'巴斯光年鑰匙圈',100,'keychain/潮流玩具公仔_巴斯光年.jpeg',''],
  [15,'翠絲鑰匙圈',100,'keychain/潮流玩具公仔_翠絲.jpeg',''],
  [16,'三眼怪鑰匙圈',100,'keychain/潮流玩具公仔_三眼怪.jpeg','編織款'],
  [17,'草莓熊鑰匙圈',100,'keychain/潮流玩具公仔_草莓熊.jpeg','編織款'],
  [18,'草莓小熊鑰匙圈',100,'keychain/潮流玩具公仔_草莓小熊.jpeg','編織款'],
  [19,'小熊維尼吐司鑰匙圈',100,'keychain/潮流玩具公仔_小熊維尼吐司鑰匙圈.jpeg','Food 維尼系列'],
  [20,'小熊維尼奶茶鑰匙圈',100,'keychain/潮流玩具公仔_小熊維尼奶茶鑰匙圈.jpeg','Food 維尼系列'],
  [21,'小熊維尼漢堡鑰匙圈',100,'keychain/潮流玩具公仔_小熊維尼漢堡鑰匙圈.jpeg','Food 維尼系列'],
  [22,'綿羊拍拍小夜燈',150,'plush/綿羊小夜燈.jpeg',''],
  [23,'毛怪(蘇利文)',150,'plush/小絨毛娃娃_毛怪.jpeg','尺寸:13cm'],
  [24,'派大星',150,'plush/小絨毛娃娃_派大星.jpeg','尺寸:13cm'],
  [25,'海綿寶寶',150,'plush/小絨毛娃娃_海綿寶寶.jpeg','尺寸:13cm'],
  [26,'史迪奇(粉)',150,'plush/小絨毛娃娃_史迪奇_粉.jpeg','尺寸:13cm'],
  [27,'史迪奇(藍)',150,'plush/小絨毛娃娃_史迪奇_藍.jpeg','尺寸:13cm'],
  [28,'美樂蒂積木',100,'blocks/積木_美樂蒂積木.jpeg','406 粒'],
  [29,'大耳狗積木',100,'blocks/積木_大耳狗.jpeg','452 粒'],
  [30,'布丁狗積木',100,'blocks/積木_布丁狗積木.jpeg','446 粒'],
  [31,'小小兵公仔鑰匙扣盲盒',50,'blocks/積木_小小兵公仔鑰匙扣盲盒.jpeg','72 個'],
  [32,'小小兵街景積木 4 合 1',168,'blocks/積木_小小兵街景積木.jpeg',''],
  [33,'小沙彌積木',99,'blocks/積木_小沙彌積木.jpeg','263 粒'],
  [34,'觀世音積木 No.6071',149,'blocks/積木_觀世音積木.jpeg','691 粒'],
  [35,'如來佛積木 No.6072',149,'blocks/積木_如來佛積木.jpeg','589 粒'],
  [36,'紫菜酥(椒鹽)',180,'food/紫菜酥_椒鹽.jpeg','椒鹽口味'],
  [37,'紫菜酥(芥末)',180,'food/紫菜酥_芥末.jpeg','芥末口味'],
  [38,'紫菜酥(香辣)',180,'food/紫菜酥_香辣.jpeg','香辣口味'],
  [39,'紫菜酥(孜然)',220,'food/紫菜酥_孜然.jpeg','孜然口味'],
  [40,'紫菜酥(梅子)',220,'food/紫菜酥_梅子.jpeg','梅子口味'],
  [41,'紫菜酥(七味唐辛子)',220,'food/紫菜酥_七味.jpeg','七味唐辛子口味'],
  [42,'原味麥片餅乾',120,'food/原味麥片餅乾.png',''],
  [43,'巧克力燕麥餅乾',150,'food/巧克力燕麥餅乾.png',''],
  [44,'杏仁堅果瓦片',220,'food/杏仁堅果瓦片.png','']
];
const localProducts = rows.map(([id,name,price,img,desc]) =>
  ({ id, name, price, stock: 10, image_url: 'asset/' + img, desc }));


// ✅ 建立浮動視窗 (Modal)
function createModal() {
  const modal = document.createElement("div");
  modal.id = "product-modal";
  modal.style.display = "none";
  modal.innerHTML = `
    <div class="modal-overlay"></div>
    <div class="modal-content">
      <button class="modal-close">✖</button>

      <div class="modal-image-wrapper">
        <button class="prev-btn">⟨</button>
        <img id="modal-image" src="" alt="">
        <button class="next-btn">⟩</button>
      </div>

      <h2 id="modal-name"></h2>
      <p id="modal-price"></p>
      <p id="modal-stock"></p>
      <p id="modal-desc"></p>
      <div class="quantity-selector">
        <button id="modal-decrease">−</button>
        <input type="number" id="modal-qty" value="1" min="1" />
        <button id="modal-increase">＋</button>
      </div>
      <button id="modal-add">加入購物車</button>
    </div>
  `;
  document.body.appendChild(modal);

  const style = document.createElement("style");
  style.textContent = `
    #product-modal {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 999;
    }
    .modal-overlay {
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0, 0, 0, 0.6);
    }
    .modal-content {
      position: relative;
      background: #fff;
      border-radius: 12px;
      padding: 1.5rem;
      width: 100vh;   /* 螢幕寬度 100% */
      height: 80vh;  /* 螢幕高度 80% */
      max-width: 300px;
      text-align: center;
      z-index: 1000;
      overflow-y: auto;
    }
    .modal-image-wrapper {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .modal-image-wrapper img {
      width: 100%;
      border-radius: 10px;
    }
    .prev-btn, .next-btn {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(0,0,0,0.4);
      color: #fff;
      border: none;
      font-size: 0.8rem;
      padding: 0.3rem 0.6rem;
      border-radius: 50%;
      cursor: pointer;
    }
    .prev-btn { left: 10px; }
    .next-btn { right: 10px; }
    .modal-close {
      position: absolute;
      top: 10px;
      right: 10px;
      background: #ff8fa3 !important;
      color: white !important;
      border: none;
      padding: 0.4rem 0.7rem;
      border-radius: 8px;
      cursor: pointer;
      font-size: 0.5rem;
      font-weight: 600;
      transition: background 0.2s ease;
      z-index: 2000; /* ✅ 確保在最上層 */
    }

    .modal-close:hover {
      background: #ff748c !important;
    }

    /* make product description smaller and easier to read */
    #product-modal .modal-content #modal-desc {
      font-size: 0.8rem;
      color: #555;
      line-height: 1.3;
      margin-top: 0.5rem;
      text-align: center;
      word-break: break-word;
    }
    /* group / category descriptions */
    .group-desc, .category-desc {
      font-size: 0.9rem;
      color: #666;
      margin: 1px 0 1px 0;
      line-height: 1.25;
      max-width: 100%;
    }
    .category-desc { font-size: 0.85rem; }
    /* description text shown next to links in the top navigation */
    .category-link-desc {
      display: inline-block;
      margin-left: 6px;
      font-size: 0.75rem;
      color: #888;
    }
  `;
  document.head.appendChild(style);
}
createModal();

// ✅ 顯示商品詳細視窗（支援多張圖片）
function showProductModal(p, stock) {
  const modal = document.getElementById("product-modal");
  const modalImg = document.getElementById("modal-image");
  const prevBtn = modal.querySelector(".prev-btn");
  const nextBtn = modal.querySelector(".next-btn");

  // 支援 image_url 為字串或陣列
  const images = Array.isArray(p.image_url) ? p.image_url : [p.image_url];
  let currentIndex = 0;

  function updateImage() {
    modalImg.src = images[currentIndex];
    prevBtn.style.display = images.length > 1 ? "block" : "none";
    nextBtn.style.display = images.length > 1 ? "block" : "none";
  }

  updateImage();

  prevBtn.onclick = () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateImage();
  };

  nextBtn.onclick = () => {
    currentIndex = (currentIndex + 1) % images.length;
    updateImage();
  };

  modal.style.display = "flex";
  document.querySelector(".floating-buttons").style.display = "none";
  document.getElementById("modal-name").textContent = p.name;
  // 顯示原價與折扣價（若促銷啟用）
  if (SALE_ACTIVE) {
    document.getElementById("modal-price").innerHTML = `價格： <span class="orig">$${p.price}</span> <span class="discount-price">$${Math.round(p.price * DISCOUNT_RATE)}</span>`;
  } else {
    document.getElementById("modal-price").textContent = `價格：$${p.price}`;
  }
  document.getElementById("modal-stock").textContent = `剩餘：${stock}`;
  document.getElementById("modal-desc").textContent = p.desc || "";

  const qtyInput = document.getElementById("modal-qty");
  const addBtn = document.getElementById("modal-add");
  const increaseBtn = document.getElementById("modal-increase");
  const decreaseBtn = document.getElementById("modal-decrease");

  // === 數量按鈕 ===
  if (stock === 0) {
    addBtn.disabled = true;
    increaseBtn.disabled = true;
    decreaseBtn.disabled = true;
  } else {
    addBtn.disabled = false;
    increaseBtn.disabled = false;
    decreaseBtn.disabled = false;
  }

  increaseBtn.onclick = () => {
    if (qtyInput.value < stock) qtyInput.value++;
  };

  decreaseBtn.onclick = () => {
    if (qtyInput.value > 1) qtyInput.value--;
  };

  addBtn.onclick = () => {
    const qty = parseInt(qtyInput.value);
    if (qty > stock) {
      alert(`⚠️ 數量超過庫存，最多只能買 ${stock} 件`);
      return;
    }
    if (stock <= 0) {
      alert(`⚠️ 商品已售完，無法加入購物車`);
      return;
    }
    updateCart(p.id, qty);
    alert(`🛒 已加入購物車：${p.name} x ${qty}`);
    qtyInput.value = 1;
    modal.style.display = "none";
    document.querySelector(".floating-buttons").style.display = "flex";
  };

  modal.querySelector(".modal-close").onclick = () => {
    modal.style.display = "none";
    qtyInput.value = 1; // 關閉時歸零
    // 🔥 恢復 floating buttons
    document.querySelector(".floating-buttons").style.display = "flex";
  };

  modal.querySelector(".modal-overlay").onclick = () => {
    modal.style.display = "none";
    qtyInput.value = 1; // 點擊背景時也歸零
    // 🔥 恢復 floating buttons
    document.querySelector(".floating-buttons").style.display = "flex";
  };
}

// ✅ 載入分類標題
function loadCategories() {
  const linksContainer = document.getElementById("category-links");
  if (!linksContainer) return;

  // Render top-level groups with their subcategory links
  linksContainer.innerHTML = groups.map(g => `
    <div class="group-links">
      <span class="group-title">${g.name}</span>
      <div class="sub-links">
        ${g.categories.map(cat => `<a class="category-link" href="#cat-${cat.id}">${cat.name}</a>`).join(' ')}
      </div>
    </div>
  `).join('\n');
}

async function loadProducts() {
  const container = document.getElementById("product-list");
  if (!container) return;

  container.innerHTML = "<p>載入中...</p>";
  container.innerHTML = "";

  // ==== 先顯示所有商品，但 stock 顯示讀取中 ====
  // Render each group first, then its categories and products
  groups.forEach(group => {

    const groupTitle = document.createElement("h1");
    groupTitle.textContent = group.name;
    groupTitle.className = 'group-title';
    container.appendChild(groupTitle);
    if (group.desc) {
      const gd = document.createElement('p');
      gd.className = 'group-desc';
      gd.textContent = group.desc;
      container.appendChild(gd);
    }

    group.categories.forEach(category => {

    const title = document.createElement("h2");
    title.textContent = category.name;
    // add id for anchor linking from top navigation
    title.id = `cat-${category.id}`;
    title.className = "category-title";
    container.appendChild(title);
    if (category.desc) {
      const cd = document.createElement('p');
      cd.className = 'category-desc';
      cd.textContent = category.desc;
      container.appendChild(cd);
    }

    const categoryContainer = document.createElement("div");
    categoryContainer.className = "category-container";

    const categoryProducts = localProducts.filter(p =>
      p.id >= category.startId && p.id <= category.endId
    );

    categoryProducts.forEach(p => {
  const div = document.createElement("div");
  div.className = "product";
  div.dataset.id = p.id;
  div.dataset.stock = Number(p.stock) || 0;

  div.innerHTML = `
    <div class="product-image-wrapper">
      <button class="prev-btn">⟨</button>
      <img class="product-card-image" src="${Array.isArray(p.image_url) ? p.image_url[0] : p.image_url}" alt="${p.name}">
      <button class="next-btn">⟩</button>
    </div>
        ${SALE_ACTIVE ? `<div class="sale-badge">${SALE_LABEL}</div>` : ''}
    <h3>${p.name}</h3>
    <p class="price">${SALE_ACTIVE ? `<span class="orig">$${p.price}</span> <span class="discount-price">$${Math.round(p.price * DISCOUNT_RATE)}</span>` : `$${p.price}`}</p>

    <p class="stock">讀取中...</p>
    <p class="card-desc">${p.desc || ""}</p>
    <div class="quantity-selector">
      <button class="decrease" disabled>−</button>
      <input type="number" value="0" min="0" disabled />
      <button class="increase" disabled>＋</button>
    </div>

    <button class="add-to-cart" disabled>加入購物車</button>
  `;
    // per-product input reference (was using document.querySelector which picked the first page input)
    const qtyInput = div.querySelector('input');

    // === per-product image carousel handling ===
    // support image_url as string or array and provide prev/next for each card
    const images = Array.isArray(p.image_url) ? p.image_url : [p.image_url];
    let currentIndex = 0;
    const cardImg = div.querySelector('.product-card-image');
    const prevBtn = div.querySelector('.prev-btn');
    const nextBtn = div.querySelector('.next-btn');

    function updateImage() {
      if (!cardImg) return;
      cardImg.src = images[currentIndex] || '';
      // hide nav if only one image
      if (images.length > 1) {
        prevBtn.style.display = 'block';
        nextBtn.style.display = 'block';
      } else {
        prevBtn.style.display = 'none';
        nextBtn.style.display = 'none';
      }
    }

    // init image & controls
    updateImage();

    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      updateImage();
    });

    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentIndex = (currentIndex + 1) % images.length;
      updateImage();
    });

    // 🔥 為 decrease 增加事件
    div.querySelector(".decrease").addEventListener("click", (e) => {
      e.stopPropagation(); // prevent bubbling to div click
      if (Number(qtyInput.value) > 0) qtyInput.value = Number(qtyInput.value) - 1;

      // 點完後仍然開 modal（保留原本行為）
      div.click();
    });

    // 🔥 為 increase 增加事件
    div.querySelector(".increase").addEventListener("click", (e) => {
      e.stopPropagation();

      const max = Number(div.dataset.stock);
      const current = Number(qtyInput.value);

      if (current < max) {
        qtyInput.value = current + 1;
      }

      div.click();
    });

    // 🔥 為 add-to-cart 增加事件
    div.querySelector(".add-to-cart").addEventListener("click", (e) => {
      e.stopPropagation();

      const qty = parseInt(qtyInput.value, 10);
      const stock = Number(div.dataset.stock);

      if (stock <= 0) {
        alert("⚠️ 商品已售完，無法加入購物車");
        return;
      }

      if (!qty || qty <= 0) {
        alert("⚠️ 請選擇購買數量");
        return;
      }

      if (qty > stock) {
        alert(`⚠️ 數量超過庫存，最多只能買 ${stock} 件`);
        return;
      }

      updateCart(p.id, qty);

      alert(`🛒 已加入購物車：${p.name} x ${qty}`);

      qtyInput.value = 0;
      div.click();
    });

    categoryContainer.appendChild(div);
    // === 點擊商品卡片開啟商品詳細浮窗 ===
  });


      container.appendChild(categoryContainer);
    });
  });

  // ==== 後端資料回來後更新庫存 ====
  try {
    const res = await fetch(`${API_BASE}/products`);
    const backendProducts = await res.json();

    updateStocks(backendProducts);

  } catch (err) {
    console.error("載入庫存失敗，使用 fallback");
  }
}


function updateStocks(backendProducts) {
  backendProducts.forEach(bp => {

    const stock = Math.max(0, Number(bp.stock) || 0);

    // 同步更新 localProducts
    const localProduct = localProducts.find(
      p => Number(p.id) === Number(bp.id)
    );

    if (localProduct) {
      localProduct.stock = stock;
    }

    const productDiv = document.querySelector(
      `.product[data-id="${bp.id}"]`
    );

    if (!productDiv) return;

    const stockElem = productDiv.querySelector(".stock");
    const decreaseBtn = productDiv.querySelector(".decrease");
    const increaseBtn = productDiv.querySelector(".increase");
    const inputElem = productDiv.querySelector("input");
    const addBtn = productDiv.querySelector(".add-to-cart");

    // 同步商品卡片庫存
    productDiv.dataset.stock = stock;

    // 更新數量上限
    inputElem.max = stock;

    // 如果目前選購數量超過庫存，自動修正
    let qty = Number(inputElem.value) || 0;

    if (qty > stock) {
      inputElem.value = stock;
    }

    if (stock > 0) {
      stockElem.textContent = `剩餘：${stock}`;

      decreaseBtn.disabled = false;
      increaseBtn.disabled = false;
      inputElem.disabled = false;
      addBtn.disabled = false;

    } else {
      stockElem.textContent = "已售完";

      inputElem.value = 0;

      decreaseBtn.disabled = true;
      increaseBtn.disabled = true;
      inputElem.disabled = true;
      addBtn.disabled = true;
    }
  });
}

// ✅ 顯示購物車內容
async function loadCart() {
  const cartEl = document.getElementById("cart");
  if (!cartEl) return;
  let cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const products = localProducts;

  const items = cart.map(c => {
    const p = products.find(p => p.id === c.id);
    if (!p) return "";
    return `<div>${p.name} x ${c.qty} = $${p.price * c.qty}</div>`;
  }).join("");

  cartEl.innerHTML = items || "購物車是空的";
}

// ✅ 結帳
let submitting = false;
async function checkout() {
  let cart = JSON.parse(localStorage.getItem("cart") || "[]");
  if (cart.length === 0) {
    alert("購物車是空的！");
    window.location.href = "index.html";
    
    return;
  }

  const delivery_method = document.querySelector('input[name="delivery"]:checked')?.value;
  const buyer_name = document.getElementById("buyer-name")?.value || "";
  const buyer_phone = document.getElementById("buyer-phone")?.value || "";
  const buyer_line = document.getElementById("buyer-line")?.value || "";
  const soap_box_check = document.querySelector('input[name="add-soapbox"]:checked')?.value;
  const soap_box_count = document.getElementById("soapbox-qty")?.value || "";

  if (!buyer_name || !buyer_phone || !buyer_line) {
    alert("請完整填寫購買者資料！");
    return;
  }

  try {

  const orderData = {
    buyer_name,
    buyer_phone,
    buyer_line,
    soap_box_count,
    delivery_method,
    items: cart
  };

  if (delivery_method === "pickup") {
    orderData.pickup_time = document.getElementById("pickup-time").value;
  }

  // === 郵寄 ===
  if (delivery_method === "shipping") {
    orderData.receiver_name = document.getElementById("receiver-name").value;
    orderData.receiver_phone = document.getElementById("receiver-phone").value;
    orderData.receiver_address = document.getElementById("receiver-address").value;

    if (!orderData.receiver_name || !orderData.receiver_phone || !orderData.receiver_address) {
      alert("請完整填寫郵寄資訊！");
      return;
    }
  }

  if (soap_box_check === "yes") {
    orderData.soap_box_count = parseInt(soap_box_count) || 0;
  }
  else {
    orderData.soap_box_count = 0;
  }

    if (submitting) return;
      submitting = true;
      const btn = document.querySelector(".checkout-btn");
      btn.disabled = true;
      btn.textContent = "送出中，請稍候…";
      const res = await fetch(`${API_BASE}/order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData)
    });

    // 检查 HTTP 状态码
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`HTTP ${res.status}: ${errorText}`);
    }

    const data = await res.json();
    
    // 检查 API 响应是否包含订单号
    if (!data.order_id) {
      throw new Error("伺服器回應缺少訂單編號");
    }

    alert("✅ 訂單已建立！編號：" + data.order_id);

    // 顯示購買明細浮窗
    showOrderSummary({
      order_id: data.order_id,
      buyer_name,
      buyer_phone,
      buyer_line,
      soap_box_count: orderData.soap_box_count,
      delivery_method,
      pickup_time: orderData.pickup_time,
      receiver_name: orderData.receiver_name,
      receiver_phone: orderData.receiver_phone,
      receiver_address: orderData.receiver_address,
      items: cart
    });

    // 清空购物车并跳转
    localStorage.removeItem("cart");
    
  } catch (error) {
    console.error("❌ 訂單建立失敗:", error);
    
    if (error.message.includes("HTTP 4") || error.message.includes("HTTP 5")) {
      alert("❌ 伺服器錯誤，請稍後再試或聯繫客服");
    } else if (error.message.includes("Failed to fetch")) {
      alert("❌ 網路連線失敗，請檢查網路連線");
    } else {
      alert("❌ 訂單建立失敗: " + error.message);
    }
  } finally {
    submitting = false;
    btn.disabled = false;
    btn.textContent = "🛍 送出訂單";
  }
}

// ✅ 顯示購買明細浮窗

function showOrderSummary(order) {
  const products = localProducts;

  // 🔹 計算商品總金額
  const productTotal = order.items.reduce((s, i) => {
    const p = products.find(p => p.id === i.id);
    return s + (p ? salePrice(p) * i.qty : 0);
  }, 0);

  // 🔹 判斷取貨方式與運費
  const deliveryMethod = order.delivery_method;
  const shippingFee =
    deliveryMethod === "shipping" && productTotal < 2000 ? 130 : 0;

  const finalTotal = productTotal + shippingFee;

  const modal = document.createElement("div");
  modal.id = "order-summary";

  modal.innerHTML = `
    <div class="summary-overlay">
      <div class="summary-box">
        <h2>✅ 訂單建立成功！</h2>

        <div class="summary-content">
          <p><strong>訂單編號：</strong>${order.order_id}</p>
          <hr>

          <h3>購買者資料</h3>
          <p>👤 姓名：${order.buyer_name}</p>
          <p>📞 電話：${order.buyer_phone}</p>
          <p>💬 Line ID：${order.buyer_line}</p>

          ${renderDeliveryInfo(order)}

          <hr>
          <h3>商品明細</h3>

          <div class="summary-items">
            ${order.items.map(i => {
              const p = products.find(p => p.id === i.id);
              return `
                <div class="summary-item">
                  <span>${p?.name || "未知商品"} × ${i.qty}</span>
                  <span>$${(p ? salePrice(p) : 0) * i.qty}</span>
                </div>
              `;
            }).join("")}
          </div>

          <hr>

          <!-- 🔹 金額資訊 -->
          ${
            deliveryMethod === "shipping" && shippingFee > 0
            ? `
              <p style="font-size:18px; color:#555;">
                商品總金額：$${productTotal}
              </p>

              <p style="font-size:18px; color:#c2410c; font-weight:bold;">
                🚚 宅配運費：$${shippingFee}
              </p>

              <div style="
                margin-top:12px;
                padding:12px 16px;
                background:#fff4e5;
                border-radius:10px;
                border:1px solid #f3c78b;
              ">
                <strong style="
                  font-size:24px;
                  color:#b91c1c;
                ">
                  應付總金額：$${finalTotal}
                </strong>
              </div>
            `
            : `
              <strong style="font-size:22px; color:#333;">
                商品總金額：$${productTotal}
              </strong>
            `
          }

          ${renderPaymentInfo(order)}
        </div>

        <div class="summary-actions">
          <button id="save-order">💾 儲存結果</button>
          <button id="close-summary">✖ 關閉</button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // === 匯出 PDF ===
  document.getElementById("save-order").onclick = async () => {
    window.print();
  };

  document.getElementById("close-summary").onclick = () => {
    window.location.href = "index.html";
  };
}


function renderDeliveryInfo(o) {
  if (o.delivery_method === "pickup") {
    return `
      <p>取貨方式：現場取貨</p>
      <p>取貨時間：${o.pickup_time || "未指定"}</p>
    `;
  }
  if (o.delivery_method === "shipping") {
    return `
      <p>取貨方式：郵寄</p>
      <p>收件人：${o.receiver_name || "未指定"}</p>
      <p>收件人電話：${o.receiver_phone || "未指定"}</p>
      <p>收件地址：${o.receiver_address || "未指定"}</p>
    `;
  }
  return "";
}

function renderPaymentInfo(order) {

  // 現場自取不顯示繳款提示
  if (order.delivery_method !== "shipping") {
    return "";
  }

  const paymentNote = `${order.buyer_name}-新春手作`;

  return `
    <div style="
      background: #fff8e8;
      border: 1px solid #e5c77b;
      border-radius: 10px;
      padding: 16px;
      margin-top: 18px;
      text-align: left;
    ">

      <h3 style="
        color: #8b4513;
        margin-top: 0;
      ">
        💳 郵寄訂單｜線上繳款
      </h3>

      <p style="font-size: 14px; color: #555;">
        如使用郵寄，請透過佛光山雷音寺線上捐款系統完成繳款。
      </p>

      <a
        href="https://fgspay.fgs.org.tw/MDON/T89080D40400"
        target="_blank"
        rel="noopener noreferrer"
        style="
          display: block;
          background: #a71d20;
          color: white;
          text-align: center;
          text-decoration: none;
          padding: 13px;
          border-radius: 7px;
          font-weight: bold;
          margin: 15px 0;
        "
      >
        前往佛光山雷音寺線上繳款 →
      </a>

      <!-- 繳費說明 -->
      <div style="
        background: #f0f6ff;
        border: 1px solid #c5d8ef;
        border-radius: 7px;
        padding: 13px;
        margin: 15px 0;
      ">

        <p style="
          color: #285b91;
          font-weight: bold;
          margin: 0 0 8px;
        ">
          📖 線上繳費操作說明
        </p>

        <p style="
          font-size: 13px;
          color: #555;
          margin: 0 0 10px;
        ">
          不清楚如何操作線上繳款嗎？請參閱繳費教學。
        </p>

        <a
          href="payment_guide.html"
          target="_blank"
          rel="noopener noreferrer"
          style="
            display: block;
            background: #356fa8;
            color: white;
            text-align: center;
            text-decoration: none;
            padding: 10px;
            border-radius: 6px;
            font-weight: bold;
            font-size: 14px;
          "
        >
          查看繳費說明 →
        </a>

      </div>

      <div style="
        background: #fff0f0;
        border-left: 4px solid #c62828;
        border-radius: 5px;
        padding: 12px;
      ">

        <p style="
          color: #b71c1c;
          font-weight: bold;
          margin-top: 0;
        ">
          ⚠️ 繳款備註請務必填寫
        </p>

        <p style="font-size: 14px;">
          請在繳款時備註以下內容，以利核對訂單：
        </p>

        <div style="
          background: white;
          border: 1px dashed #c62828;
          padding: 12px;
          border-radius: 5px;
          text-align: center;
          font-size: 18px;
          font-weight: bold;
          color: #b71c1c;
        ">
          ${paymentNote}
        </div>

        <p style="
          font-size: 12px;
          color: #777;
          margin-bottom: 0;
        ">
          請確認姓名正確，並完整填寫「-新春手作」。
        </p>

      </div>

    </div>
  `;
}

// === 訂單查詢浮窗控制 ===
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("orderSearchModal");
  const openBtn = document.getElementById("searchOrderBtn");
  const closeBtn = modal?.querySelector(".close");
  const searchBtn = document.getElementById("order-search-btn");
  

  openBtn?.addEventListener("click", () => {
    modal.style.display = "block";
  });

  closeBtn?.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  // === 查詢訂單 ===
  searchBtn?.addEventListener("click", async () => {
    const q = document.getElementById("order-search-input").value.trim();
    const resultBox = document.getElementById("order-search-result");
    resultBox.innerHTML = "查詢中...";

    if (!q) {
      resultBox.innerHTML = "⚠️ 請輸入訂單編號或姓名";
      return;
    }

    try {
      const phone = document.getElementById("order-search-phone").value.trim();
      if (!q || !phone) { resultBox.innerHTML = "⚠️ 請輸入訂單編號或姓名,以及下單電話"; return; }
      const res = await fetch(`${API_BASE}/order/search?q=${encodeURIComponent(q)}&phone=${encodeURIComponent(phone)}`);
      if (!res.ok) { const e = await res.json().catch(() => ({})); throw new Error(e.message || "查詢失敗"); }
      const data = await res.json();

      // 整理查詢結果
      const grouped = {};
      data.forEach(r => {
        if (!grouped[r.order_id]) {
          grouped[r.order_id] = {
            buyer_name: r.buyer_name,
            buyer_phone: r.buyer_phone,
            buyer_line: r.buyer_line,
            soap_box_count: r.soap_box_count,
            delivery_method: r.delivery_method,
            pickup_time: r.pickup_time,
            receiver_name: r.receiver_name,
            receiver_phone: r.receiver_phone,
            receiver_address: r.receiver_address,
            items: []
          };
        }
        grouped[r.order_id].items.push({
          name: r.product_name,
          price: r.price,
          qty: r.quantity
        });
      });

      resultBox.innerHTML = Object.entries(grouped)
        .map(([id, o]) => `
          <div class="order-result-card">
            <h4>🧾 訂單編號：${id}</h4>
            <p>姓名：${o.buyer_name}</p>
            <p>電話：${o.buyer_phone}</p>
            <p>Line ID：${o.buyer_line}</p>
            ${renderDeliveryInfo(o)}
            <h3>商品明細</h3>
            ${o.soap_box_count > 0 ? `
            <div class="summary-item">
              <span>佛光普皂禮盒 × ${o.soap_box_count}</span>
              <span>$${o.soap_box_count * 20}</span>
            </div>
            ` : ""}
            <ul>
              ${o.items.map(i => `<li>${i.name} × ${i.qty} = $${i.price * i.qty}</li>`).join("")}
            </ul>
            <p><strong>總金額：</strong>$${o.items.reduce((s, i) => s + i.price * i.qty, 0)+ (o.soap_box_count * 20)}</p>
                    <!-- 🟥 新增取消訂單按鈕 -->
        <button class="revert-order-btn" style="
          background:#ff4d4f;
          color:white;
          border:none;
          padding:0.55rem 1rem;
          border-radius:6px;
          cursor:pointer;
          font-weight:600;
        ">取消訂單</button>
          </div>
        `).join("");
      // === 🟥 綁定取消訂單的事件監聽 ===
      document.querySelectorAll(".revert-order-btn").forEach(btn => {
        btn.addEventListener("click", async (e) => {
          const card = e.target.closest(".order-result-card");
          const orderId = card.querySelector("h4").textContent.replace(/\D/g, "");

          if (!confirm(`確定要取消訂單 ${orderId} 並恢復庫存嗎？`)) return;

          try {
            const r = await fetch(`${API_BASE}/order/revert/${orderId}`, {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ phone })
            });

            if (!r.ok) {
              alert("❌ 取消失敗");
              return;
            }

            alert(`訂單 ${orderId} 已取消並恢復庫存！`);
            card.remove(); // 從畫面移除

          } catch (error) {
            alert("❌ 系統錯誤：" + error.message);
          }
        });
      });
    } catch (err) {
      resultBox.innerHTML = "❌ 查詢失敗：" + err.message;
    }
  });
  
});

// === 聯繫我們浮窗控制 ===
document.addEventListener("DOMContentLoaded", () => {
  const contactModal = document.getElementById("contactModal");
  const contactBtn = document.getElementById("contactBtn");
  const closeBtns = document.querySelectorAll(".modal .close");

  contactBtn?.addEventListener("click", () => {
    contactModal.style.display = "block";
  });

  closeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      btn.closest(".modal").style.display = "none";
    });
  });

  window.addEventListener("click", (e) => {
    if (e.target === contactModal) contactModal.style.display = "none";
  });
});

// === 聯繫我們留言送出（寫入後端） ===
document.addEventListener("DOMContentLoaded", () => {
  const sendBtn = document.getElementById("sendMessageBtn");
  if (!sendBtn) return;

  sendBtn.addEventListener("click", async () => {
    const name = document.getElementById("msg-name").value.trim();
    const phone = document.getElementById("msg-phone").value.trim();
    const lineid = document.getElementById("msg-line").value.trim();
    const content = document.getElementById("msg-content").value.trim();

    if (!name || !phone || !lineid || !content) {
      alert("⚠️ 請完整填寫所有欄位！");
      return;
    }

    const payload = { name, phone, lineid, content };

    try {
      const res = await fetch(`${API_BASE}/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg);
      }

      alert("🎉 您的留言已成功送出！我們會盡快回覆您！");
      document.getElementById("contactModal").style.display = "none";

      // 清空欄位
      document.getElementById("msg-name").value = "";
      document.getElementById("msg-phone").value = "";
      document.getElementById("msg-line").value = "";
      document.getElementById("msg-content").value = "";
      
    } catch (err) {
      alert("❌ 無法傳送留言：" + err.message);
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const contactModal = document.getElementById("contactModal");
  const contactBtn = document.getElementById("contactBtn");
  const closeBtn = document.querySelector(".contact-close");

  contactBtn?.addEventListener("click", () => {
    contactModal.style.display = "flex";
  });

  closeBtn?.addEventListener("click", () => {
    contactModal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === contactModal) {
      contactModal.style.display = "none";
    }
  });
});

// ===== 伺服器喚醒提示(Render 免費方案閒置後第一次要等 30~60 秒)=====
function wakeServer() {
  const banner = document.createElement("div");
  banner.id = "wake-banner";
  banner.hidden = true;
  banner.setAttribute("role", "status");
  banner.textContent = "伺服器載入中, 約需等待 30 到 60 秒,請稍候…";
  document.body.prepend(banner);

  const timer = setTimeout(() => { banner.hidden = false; }, 3000);   // 3 秒沒回應才顯示
  return fetch(`${API_BASE}/health`, { cache: "no-store" })
    .catch(() => {})                                                  // 失敗不報錯,由各功能自己處理
    .finally(() => { clearTimeout(timer); banner.hidden = true; });   // 回應後隱藏
}

// 🚀 初始化
wakeServer();
loadProducts();
loadCart();
initCartBadge();
updateCartBadge();

const promoBadge = document.getElementById("promo-badge");
if (promoBadge && Date.now() < SALE_END) {
  promoBadge.hidden = false;
  promoBadge.textContent = SALE_ACTIVE
    ? `🔥 ${SALE_LABEL} 進行中,今天 23:59 結束`
    : `${SALE_LABEL} 即將開跑`;
}
