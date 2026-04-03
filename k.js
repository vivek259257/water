const products = [
  { id:1, name:"Himalayan 1L", brand:"Himalayan", type:"natural", price:45, emoji:"🏔️", desc:"Himalaya ki glaciers se", badge:"green", badgeText:"Best Seller" },
  { id:2, name:"Bisleri 500ml", brand:"Bisleri", type:"mineral", price:20, emoji:"💧", desc:"India ka #1 mineral water", badge:"blue", badgeText:"Popular" },
  { id:3, name:"Kinley Sparkling", brand:"Kinley", type:"sparkling", price:55, emoji:"✨", desc:"Refreshing bubbly water", badge:"orange", badgeText:"New" },
  { id:4, name:"Evian Natural 750ml", brand:"Evian", type:"natural", price:180, emoji:"🌿", desc:"French Alps se laya gaya", badge:"green", badgeText:"Premium" },
  { id:5, name:"Aquafina 1L", brand:"Aquafina", type:"mineral", price:25, emoji:"🔵", desc:"Ultra purified water", badge:"blue", badgeText:"Value" },
  { id:6, name:"Qua Sparkling 300ml", brand:"Qua", type:"sparkling", price:65, emoji:"🫧", desc:"Premium sparkling water", badge:"orange", badgeText:"Fancy" },
  { id:7, name:"Alkalife pH 8.8", brand:"Alkalife", type:"alkaline", price:120, emoji:"⚗️", desc:"High pH alkaline water", badge:"green", badgeText:"Healthy" },
  { id:8, name:"Bailley 2L", brand:"Bailley", type:"mineral", price:40, emoji:"💦", desc:"Bade size mein value deal", badge:"blue", badgeText:"Family" },
  { id:9, name:"Vedica Mountain", brand:"Vedica", type:"natural", price:90, emoji:"🗻", desc:"Uttarakhand spring water", badge:"green", badgeText:"Organic" },
  { id:10, name:"Tata Copper+ 1L", brand:"Tata", type:"alkaline", price:75, emoji:"🟤", desc:"Copper infused water", badge:"orange", badgeText:"Trending" },
  { id:11, name:"Perrier 330ml", brand:"Perrier", type:"sparkling", price:150, emoji:"🍾", desc:"French sparkling classic", badge:"orange", badgeText:"Imported" },
  { id:12, name:"Raw Pressery H2O", brand:"Raw", type:"alkaline", price:95, emoji:"🌱", desc:"Cold pressed alkaline", badge:"green", badgeText:"Vegan" }
];

let cart = [];

function renderProducts(list) {
  const grid = document.getElementById('product-grid');
  grid.innerHTML = list.map(p => `
    <div class="card" data-type="${p.type}">
      <div class="card-top" style="background:${p.type==='natural'?'#e8f5e9':p.type==='mineral'?'#e3f2fd':p.type==='sparkling'?'#f3e5f5':'#fff3e0'}">${p.emoji}</div>
      <div class="card-body">
        <div class="brand-tag">${p.brand}</div>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="card-footer">
          <span class="price">₹${p.price}</span>
          <button class="add-btn" onclick="addToCart(${p.id})">+ Cart</button>
        </div>
        <span class="badge ${p.badge}" style="margin-top:8px;display:inline-block">${p.badgeText}</span>
      </div>
    </div>
  `).join('');
}

function filterProducts(type, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const filtered = type === 'all' ? products : products.filter(p => p.type === type);
  renderProducts(filtered);
}

function addToCart(id) {
  const item = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...item, qty: 1 });
  updateCartUI();
  showToast(`✅ ${item.name} cart mein add hua!`);
  document.getElementById('cart-section').style.display = 'block';
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCartUI();
}

function updateCartUI() {
  document.getElementById('cart-count').textContent = cart.reduce((s, c) => s + c.qty, 0);
  const container = document.getElementById('cart-items');
  if (cart.length === 0) {
    container.innerHTML = '<div class="empty-msg">Cart khali hai 😔</div>';
    document.getElementById('cart-total').textContent = '';
    return;
  }
  container.innerHTML = cart.map(c => `
    <div class="cart-item">
      <span>${c.emoji} ${c.name} × ${c.qty}</span>
      <span>₹${c.price * c.qty}<button class="remove-btn" onclick="removeFromCart(${c.id})">✕</button></span>
    </div>`).join('');
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById('cart-total').textContent = `Kul: ₹${total}`;
}

function toggleCart() {
  const s = document.getElementById('cart-section');
  s.style.display = s.style.display === 'none' ? 'block' : 'none';
  if (s.style.display === 'block') s.scrollIntoView({ behavior: 'smooth' });
}

function checkout() {
  if (cart.length === 0) { showToast("⚠️ Cart khali hai!"); return; }
  showToast("🎉 Order placed! Dhanyawad!");
  cart = [];
  updateCartUI();
  document.getElementById('cart-section').style.display = 'none';
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.display = 'block';
  setTimeout(() => t.style.display = 'none', 2500);
}

renderProducts(products);