const CART_KEY = "freshFruitsCart";
let cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");

function saveCart(){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
function money(value){ return "₱" + Number(value).toFixed(2); }

function displayProducts(){
  const list = document.getElementById("product-list");
  if(!list) return;
  list.innerHTML = products.map(product => `
    <article class="product">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p class="price">${money(product.price)}</p>
      <button class="btn" onclick="addToCart(${product.id})">Add to Cart +</button>
    </article>`).join("");
}

function addToCart(id){
  const product = products.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);
  if(existing) existing.quantity++;
  else cart.push({...product, quantity:1});
  saveCart();
  alert(product.name + " added to cart!");
  displayCart();
}

function changeQuantity(id, amount){
  const item = cart.find(product => product.id === id);
  if(!item) return;
  item.quantity += amount;
  if(item.quantity <= 0) cart = cart.filter(product => product.id !== id);
  saveCart();
  displayCart();
}

function displayCart(){
  const container = document.getElementById("cart-items");
  const totalElement = document.getElementById("total");
  const heading = document.getElementById("cart-heading");
  if(!container || !totalElement) return;

  if(cart.length === 0){
    if(heading) heading.style.display = "none";
    container.innerHTML = '<p class="empty">Your cart is empty. <a href="products.html">Browse products</a>.</p>';
    totalElement.textContent = "Total: ₱0.00";
    return;
  }

  if(heading) heading.style.display = "grid";
  let total = 0;
  container.innerHTML = cart.map(item => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    return `<div class="cart-item">
      <div class="cart-product"><strong>${item.name}</strong></div>
      <div class="cart-price">${money(item.price)}</div>
      <div class="cart-quantity">
        <button aria-label="Decrease ${item.name}" onclick="changeQuantity(${item.id},-1)">-</button>
        <strong>${item.quantity}</strong>
        <button aria-label="Increase ${item.name}" onclick="changeQuantity(${item.id},1)">+</button>
      </div>
      <strong class="cart-subtotal">${money(subtotal)}</strong>
    </div>`;
  }).join("");
  totalElement.textContent = "Total: " + money(total);
}

function setupCheckout(){
  const form = document.getElementById("checkout-form");
  if(!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    if(cart.length === 0){
      alert("Your cart is empty! Please add fruits first.");
      return;
    }
    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const payment = document.getElementById("payment").value;
    const total = cart.reduce((sum,item) => sum + item.price * item.quantity, 0);
    const orderDetails = cart.map(item => `${item.name} x ${item.quantity}`).join("\n");
    alert("ORDER SUCCESSFULLY PLACED!\n\nCustomer: " + name +
      "\nPhone: " + phone + "\nAddress: " + address +
      "\nPayment: " + payment + "\n\nOrders:\n" + orderDetails +
      "\n\nTotal: " + money(total) + "\n\nThank you for ordering!");
    cart = [];
    saveCart();
    displayCart();
    form.reset();
  });
}

displayProducts();
displayCart();
setupCheckout();
