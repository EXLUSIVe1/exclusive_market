// === MAHSULOT QO‘SHISH ===
function addProduct() {
  const name = document.getElementById("name").value.trim();
  const description = document.getElementById("description").value.trim();
  const price = document.getElementById("price").value.trim();
  const fileInput = document.getElementById("imageUpload");
  const file = fileInput.files[0];

  if (!name || !description || !price || !file) {
    alert("⚠️ Iltimos, barcha maydonlarni to‘ldiring!");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const imageUrl = e.target.result;
    const newProduct = { name, description, price, image: imageUrl };

    const products = JSON.parse(localStorage.getItem("products")) || [];
    products.push(newProduct);
    localStorage.setItem("products", JSON.stringify(products));

    alert("✅ Mahsulot muvaffaqiyatli qo‘shildi!");
    location.reload();
  };
  reader.readAsDataURL(file);
}

// === MAHSULOTLARNI CHIQARISH ===
function loadProducts() {
  const productList = document.getElementById("productList");
  const products = JSON.parse(localStorage.getItem("products")) || [];

  productList.innerHTML = "";

  if (products.length === 0) {
    productList.innerHTML =
      "<p style='text-align:center;opacity:0.6;'>Mahsulotlar hali qo‘shilmagan.</p>";
    return;
  }

  products.forEach((p, i) => {
    const div = document.createElement("div");
    div.className = "admin-item";
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <p><b>${p.price} so‘m</b></p>
      <div class="actions">
        <button onclick="deleteProduct(${i})">🗑️</button>
      </div>
    `;
    productList.appendChild(div);
  });
}

// === MAHSULOTNI O‘CHIRISH ===
function deleteProduct(i) {
  const products = JSON.parse(localStorage.getItem("products")) || [];
  products.splice(i, 1);
  localStorage.setItem("products", JSON.stringify(products));
  loadProducts();
}

// === YUKLANGANDA MAHSULOTLARNI KO‘RSATISH ===
window.addEventListener("DOMContentLoaded", loadProducts);
