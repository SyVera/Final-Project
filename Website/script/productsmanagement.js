// --- Global variable for edit ---
let currentEditCard = null;

// --- EDIT PRODUCT MODAL ---
function openEditModal(productCard) {
  currentEditCard = productCard;
  document.getElementById("edit-name").value = productCard.dataset.name;
  document.getElementById("edit-price").value = productCard.dataset.price;
  document.getElementById("edit-desc").value = productCard.dataset.desc;
  document.getElementById("edit-img").value = productCard.querySelector("img").src;
  document.getElementById("editProductModal").style.display = "flex";
}

function closeEditModal() {
  document.getElementById("editProductModal").style.display = "none";
}

document.getElementById("save-edit-btn").addEventListener("click", function() {
  if (!currentEditCard) return;

  currentEditCard.dataset.name = document.getElementById("edit-name").value;
  currentEditCard.dataset.price = document.getElementById("edit-price").value;
  currentEditCard.dataset.desc = document.getElementById("edit-desc").value;

  currentEditCard.querySelector("h3").innerText = document.getElementById("edit-name").value;
  currentEditCard.querySelector(".price").innerText = document.getElementById("edit-price").value;
  currentEditCard.querySelector(".description").innerText = document.getElementById("edit-desc").value;
  currentEditCard.querySelector("img").src = document.getElementById("edit-img").value;

  closeEditModal();
});

// --- ADD PRODUCT MODAL ---
function openAddProductModal() {
  document.getElementById("addProductModal").style.display = "flex";
}

function closeAddProductModal() {
  document.getElementById("addProductModal").style.display = "none";
}

document.getElementById("open-add-product").addEventListener("click", openAddProductModal);

document.getElementById("add-product-btn").addEventListener("click", function() {
  const name = document.getElementById("new-name").value.trim();
  const price = document.getElementById("new-price").value.trim();
  const desc = document.getElementById("new-desc").value.trim();
  const img = document.getElementById("new-img").value.trim() || "../image/uploadicon.jpg";

  if (!name || !price) {
    alert("Please fill in Product Name and Price!");
    return;
  }

  const container = document.querySelector(".products-container");

  const card = document.createElement("div");
  card.className = "product";
  card.dataset.name = name;
  card.dataset.price = price;
  card.dataset.desc = desc;

  card.innerHTML = `
    <img src="${img}" alt="${name}">
    <div class="info">
      <h3>${name}</h3>
      <p class="price">${price}</p>
      <p class="description">${desc}</p>
      <button class="edit-btn">Edit</button>
      <button class="delete-product-btn">Delete</button>
    </div>
  `;

  container.appendChild(card);

  attachProductCardListeners(card);

  // Reset form
  document.getElementById("new-name").value = "";
  document.getElementById("new-price").value = "";
  document.getElementById("new-desc").value = "";
  document.getElementById("new-img").value = "";

  closeAddProductModal();
});

// --- ATTACH EDIT & DELETE TO PRODUCT CARDS ---
function attachProductCardListeners(card) {
  const editBtn = card.querySelector(".edit-btn");
  const deleteBtn = card.querySelector(".delete-product-btn");

  editBtn.addEventListener("click", function() {
    openEditModal(card);
  });

  deleteBtn.addEventListener("click", function() {
    if (confirm(`Are you sure you want to delete product "${card.dataset.name}"?`)) {
      card.remove();
    }
  });
}

// Attach listeners to existing products
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".product").forEach(card => attachProductCardListeners(card));
});