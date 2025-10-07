// ======= SAYT YUKLANISHIDA LOADER =======
window.addEventListener("load", () => {
  const loader = document.querySelector(".loader");
  setTimeout(() => {
    loader.classList.add("hide");
  }, 1000);
});

// ======= MAHSULOTLARNI CHIQARISH =======
async function loadProducts() {
  try {
    const res = await fetch("products.json");
    const data = await res.json();

    const container = document.querySelector(".product-grid");
    container.innerHTML = "";

    data.forEach(product => {
      const card = document.createElement("div");
      card.classList.add("product");
      card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <p><strong>${product.price}</strong></p>
      `;
      container.appendChild(card);
    });
  } catch (error) {
    console.error("Xato:", error);
  }
}

// ======= MAHSULOTLARNI SAHIFADA KO‘RSATISH =======
document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector(".product-grid")) {
    loadProducts();
  }
});

// ======= ADMIN PANELGA O‘TISH =======
function goToAdmin() {
  window.location.href = "admin.html";
}

// ======= LOGIN SAHIFASIGA O‘TISH =======
function goToLogin() {
  window.location.href = "login.html";
}
