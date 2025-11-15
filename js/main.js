function toggleMenu() {
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.toggle("active");
}

window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  header.classList.toggle("scrolled", window.scrollY > 50);
});

let cartCount = 0;
function toggleCart() {
  cartCount++;
  document.getElementById("cartCount").textContent = cartCount;
}

function goToCart() {
  window.location.href = "carrito.html";
}

function updateCartCount() {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  let total = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  document.getElementById("cartCount").textContent = total;
}

updateCartCount();

// ABRIR MODAL
document.querySelector(".mission-btn").addEventListener("click", () => {
  document.getElementById("aboutModal").classList.add("show");
});

// CERRAR MODAL
document.querySelector(".about-close").addEventListener("click", () => {
  document.getElementById("aboutModal").classList.remove("show");
});

// CERRAR SI HACE CLICK FUERA
document.getElementById("aboutModal").addEventListener("click", (e) => {
  if (e.target.id === "aboutModal") {
    document.getElementById("aboutModal").classList.remove("show");
  }
});

const modal = document.getElementById("applyModal");
const closeBtn = document.querySelector(".close");
const form = document.getElementById("applyForm");
const successMessage = document.getElementById("successMessage");

// Abre el modal con la info del puesto
function openApplyModal(jobTitle, company, description) {
    document.getElementById("modalJobTitle").textContent = jobTitle;
    document.getElementById("modalCompany").textContent = company;
    document.getElementById("jobPosition").value = jobTitle;

    modal.style.display = "flex";
}

// Cerrar modal
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };

// Enviar formulario a tu correo con EmailJS
form.addEventListener("submit", function(e){
  e.preventDefault();

  emailjs.sendForm("service_np2ls8z", "template_pbzdf2u", this)
    .then(() => {
      successMessage.style.display = "block";
      form.reset();
    })
    .catch((error) => {
      alert("Error enviando el formulario: " + JSON.stringify(error));
    });
});
