const cartItemsDiv = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}

function loadCart() {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  cartItemsDiv.innerHTML = "";

  if (carrito.length === 0) {
    cartItemsDiv.innerHTML = "<p>Tu carrito está vacío.</p>";
    totalPriceEl.textContent = "S/ 0.00";
    return;
  }

  let total = 0;

  carrito.forEach((item, index) => {
    total += item.precio * item.cantidad;

    cartItemsDiv.innerHTML += `
      <div class="cart-item">
        <img src="${item.img || 'img/default.png'}">

        <div class="cart-info">
          <h3>${item.nombre}</h3>

          <p class="details">
            Talla: ${item.talla || "-"} <br>
            Color: <span style="display:inline-block;width:15px;height:15px;border-radius:50%;background:${item.color};"></span>
          </p>

          <div class="qty-box">
            <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
            <span>${item.cantidad}</span>
            <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
          </div>
        </div>

        <button class="remove-btn" onclick="removeItem(${index})">Eliminar</button>
      </div>
    `;
  });

  totalPriceEl.textContent = "S/ " + total.toFixed(2);
}

function changeQty(index, change) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  carrito[index].cantidad += change;
  if (carrito[index].cantidad < 1) carrito[index].cantidad = 1;

  localStorage.setItem("carrito", JSON.stringify(carrito));
  loadCart();
}

function removeItem(index) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  carrito.splice(index, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));

  showToast("Producto eliminado");
  loadCart();
}

loadCart();

document.querySelector(".checkout-btn").addEventListener("click", () => {
  
  // Vaciar carrito
  localStorage.removeItem("carrito");

  // Actualizar visualmente
  cartItemsDiv.innerHTML = "<p>Tu carrito está vacío.</p>";
  totalPriceEl.textContent = "S/ 0.00";

  // Mostrar popup
  document.getElementById("purchasePopup").style.display = "flex";
});

function closePurchasePopup() {
  window.location.href = "index.html";
}