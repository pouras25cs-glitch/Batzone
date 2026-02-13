// ================= PRODUCT DATA =================

const products = [
  { name: "English Willow Pro Bat", price: 7999, img: "001_Close_up_a68e3560-4d3e-4475-8cf1-b57b1387c666.webp" },
  { name: "Kashmir Willow Bat", price: 2999, img: "dsc-blak-11-india-range-kashmir-willow-cricket-bat-2.webp" },
  { name: "Training Cricket Bat", price: 1499, img: "11206.webp" },
  { name: "Power Hitter Bat", price: 5499, img: "Hitter-Edition-1-819x1024 (1).jpg" },
  { name: "Junior Cricket Bat", price: 999, img: "gg-gonex-junior-cricket-bat-size-3-for-age-group-8-years-pvc-plastic-cricket-bat-400-g-product-images-orvfygcvavz-p601694817-1-202305221829.webp" },
  { name: "Tennis Ball Bat", price: 1299, img: "sixer-edition-hard-tennis-cricket-bat-all-views.webp" },
  { name: "Leather Ball Bat", price: 4599, img: "6_1a025e57-9681-4061-a88b-a5c03ede6d89.webp" },
  { name: "Premium Match Bat", price: 8999, img: "dsc-brown-super-natrual-cricket-bat-22.jpg" },
  { name: "Beginner Bat", price: 1999, img: "Beginner1.png" },
  { name: "All Rounder Bat", price: 3999, img: "images.jpeg" },
  { name: "Lightweight Bat", price: 3499, img: "1100x1100.jpeg" },
  { name: "Heavy Blade Bat", price: 5999, img: "killer-edition-hard-tennis-bat-three-profiles-side-front-back.webp" },
  { name: "Street Cricket Bat", price: 899, img: "3edd20380e2becd8f29a5094d30defd6.jpg" },
  { name: "College Match Bat", price: 4999, img: "unnamed-7-1.jpg" },
  { name: "Pro League Bat", price: 9999, img: "Hitter-Pro-Edition-All-Sides-2.webp" },
  { name: "Defense Master Bat", price: 3799, img: "51TMN4GI4EL.jpg" },
  { name: "Attack Pro Bat", price: 6899, img: "Photoroom_20251127_130746-700x700.jpg" },
  { name: "Wooden Classic Bat", price: 2599, img: "il_fullxfull.3602586219_fvix.webp" },
  { name: "Elite Cricket Bat", price: 8299, img: "ss_ton_elite_english_willow_cricket_bat_2_.jpg" },
  { name: "PowerDrive Bat", price: 7499, img: "images (1).jpeg" }
];


// ================= CART DATA =================

let cart = [];
let total = 0;

const productList = document.getElementById("product-list");


// ================= LOAD PRODUCTS =================

function loadProducts(list) {
  productList.innerHTML = "";

  list.forEach((p) => {
    productList.innerHTML += `
      <div class="product">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick='addToCart(${JSON.stringify(p)})'>
          Add to Cart
        </button>
      </div>
    `;
  });
}


// ================= ADD TO CART =================

function addToCart(product) {
  cart.push(product);
  total += product.price;

  document.getElementById("cart-count").innerText = cart.length;
  document.getElementById("total").innerText = total;

  renderCart();
}


// ================= RENDER CART =================

function renderCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";

  cart.forEach((item, i) => {
    cartItems.innerHTML += `
      <div class="cart-item">
        <span>${item.name} - ₹${item.price}</span>
        <button onclick="removeItem(${i})">X</button>
      </div>
    `;
  });
}


// ================= REMOVE ITEM =================

function removeItem(index) {
  total -= cart[index].price;
  cart.splice(index, 1);

  document.getElementById("cart-count").innerText = cart.length;
  document.getElementById("total").innerText = total;

  renderCart();
}


// ================= TOGGLE CART =================

function toggleCart() {
  document.getElementById("cart-panel").classList.toggle("show");
}


// ================= SEARCH =================

function searchBats() {
  const value = document
    .getElementById("search")
    .value
    .toLowerCase();

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );

  loadProducts(filtered);
}


// ================= CLOSE CART ON OUTSIDE CLICK =================

document.addEventListener("click", function(e) {
  const cartPanel = document.getElementById("cart-panel");
  const cartBtn = document.querySelector(".cart-btn");

  if (!cartPanel.contains(e.target) &&
      !cartBtn.contains(e.target)) {
    cartPanel.classList.remove("show");
  }
});


// ================= CHECKOUT =================

function openCheckout() {
  if (cart.length === 0) {
    alert("Your cart is empty");
    return;
  }

  document.getElementById("checkoutModal").style.display = "flex";
}

function closeCheckout() {
  document.getElementById("checkoutModal").style.display = "none";
}


// ================= PLACE ORDER =================

function placeOrder() {
  const mobile = document.getElementById("mobile").value;
  const address = document.getElementById("address").value;
  const payment =
    document.querySelector('input[name="payment"]:checked').value;

  if (mobile.length < 10 || address === "") {
    alert("Please enter valid mobile number and address");
    return;
  }

  let paymentText = "";

  if (payment === "upi") paymentText = "UPI / PhonePe / GPay";
  if (payment === "card") paymentText = "Card Payment";
  if (payment === "cod") paymentText = "Cash on Delivery";

  alert(
    "Order Placed Successfully!\n\n" +
    "Mobile: " + mobile + "\n" +
    "Payment: " + paymentText + "\n" +
    "Amount: ₹" + total
  );

  // RESET
  cart = [];
  total = 0;

  document.getElementById("cart-count").innerText = 0;
  document.getElementById("total").innerText = 0;

  renderCart();
  closeCheckout();
}


// ================= INITIAL LOAD =================

loadProducts(products);
