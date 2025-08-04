let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  updateCartCount();
  alert(name + " added to cart!");
}

function updateCartCount() {
  document.getElementById("cart-count").innerText = cart.length;
}

function viewCart() {
  const cartModal = document.getElementById("cart-modal");
  const cartItems = document.getElementById("cart-items");
  const totalPriceEl = document.getElementById("total-price");

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = ${item.name} - ₹${item.price};
    cartItems.appendChild(li);
    total += item.price;
  });

  totalPriceEl.innerText = total;
  cartModal.style.display = "flex";
}

function closeCart() {
  document.getElementById("cart-modal").style.display = "none";
}

function searchProducts() {
  const query = document.getElementById("search").value.toLowerCase();
  const products = document.querySelectorAll(".product");

  products.forEach(product => {
    const text = product.innerText.toLowerCase();
    product.style.display = text.includes(query) ? "block" : "none";
  });
}