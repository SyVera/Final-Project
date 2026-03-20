
// === ORDER MANAGEMENT ===

// Open Order Modal
function openModal(id, customer, address, order, total, status) {
  document.getElementById("modal-id").innerText = id;
  document.getElementById("modal-customer").innerText = customer;
  document.getElementById("modal-address").innerText = address;
  document.getElementById("modal-order").innerText = order;
  document.getElementById("modal-total").innerText = total;
  document.getElementById("modal-status").innerText = status;
  document.getElementById("status-select").value = status;
  document.getElementById("orderModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("orderModal").style.display = "none";
}

function updateStatus() {
  const newStatus = document.getElementById("status-select").value;
  document.getElementById("modal-status").innerText = newStatus;

  const cardId = document.getElementById("modal-id").innerText;
  const card = document.querySelector(`.order-card[data-id="${cardId}"]`);
  if (card) {
    card.dataset.status = newStatus;
    card.querySelector(".status").innerText = newStatus;
    card.style.borderColor = getBorderColor(newStatus);
  }
}

function getBorderColor(status) {
  switch (status) {
    case "Pending": return "orange";
    case "Accepted": return "blue";
    case "Declined": return "red";
    case "Delivered": return "green";
    default: return "#000";
  }
}

function attachCardListeners(card) {
  // View
  card.querySelector(".view-btn")?.addEventListener("click", function() {
    const c = this.parentElement;
    openModal(c.dataset.id, c.dataset.customer, c.dataset.address, c.dataset.order, c.dataset.total, c.dataset.status);
  });

  // Delete
  let deleteBtn = card.querySelector(".delete-btn");
  if (!deleteBtn) {
    deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    card.appendChild(deleteBtn);
  }
  deleteBtn.addEventListener("click", function() {
    const c = this.parentElement;
    if (confirm(`Are you sure you want to delete order ${c.dataset.id}?`)) {
      c.remove();
    }
  });
}

function closeAddModal() {
  document.getElementById("addOrderModal").style.display = "none";
}

function addOrder() {
  const id = document.getElementById("new-order-id").value.trim();
  const customer = document.getElementById("new-customer").value.trim();
  const address = document.getElementById("new-address").value.trim();
  const order = document.getElementById("new-order").value.trim();
  const total = document.getElementById("new-total").value.trim();
  const status = document.getElementById("new-status").value;

  if (!id || !customer) return alert("Please fill in Order ID and Customer Name!");

  const container = document.querySelector(".orders-container");
  const card = document.createElement("div");
  card.className = "order-card";
  card.dataset.id = id;
  card.dataset.customer = customer;
  card.dataset.address = address;
  card.dataset.order = order;
  card.dataset.total = total;
  card.dataset.status = status;
  card.style.borderColor = getBorderColor(status);
  card.innerHTML = `
    <p><strong>Order ID:</strong> ${id}</p>
    <p><strong>Status:</strong> <span class="status">${status}</span></p>
    <button class="view-btn">View Order</button>
    <button class="delete-btn">Delete</button>
  `;
  container.appendChild(card);
  attachCardListeners(card);

  // Reset form
  document.getElementById("new-order-id").value = "";
  document.getElementById("new-customer").value = "";
  document.getElementById("new-address").value = "";
  document.getElementById("new-order").value = "";
  document.getElementById("new-total").value = "";
  document.getElementById("new-status").value = "Pending";
  closeAddModal();
}

// === DOM Content Loaded ===
document.addEventListener("DOMContentLoaded", () => {
  // Orders
  document.querySelectorAll(".order-card").forEach(card => attachCardListeners(card));
  document.getElementById("add-order-btn")?.addEventListener("click", () => {
    document.getElementById("addOrderModal").style.display = "flex";
  });
  document.getElementById("add-order-submit")?.addEventListener("click", addOrder);

  // Products
  document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.addEventListener("click", function() {
      const card = this.closest(".product");
      openEditModal(card);
    });
  });
  document.getElementById("save-edit-btn").addEventListener("click", saveProductChanges);
});