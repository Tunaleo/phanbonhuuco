// State Management
let selectedProduct = null;
let currentQuantity = 1;
let currentFormData = {
  name: "",
  phone: "",
  address: "",
};

// DOM Elements
const orderModal = document.getElementById("order-modal");
const closeModalBtn = document.getElementById("close-modal");
const cancelBtn = document.getElementById("cancel-btn");
const orderForm = document.getElementById("order-form");
const quantityInput = document.getElementById("quantity-input");
const successMessage = document.getElementById("success-message");
const modalContent = document.getElementById("modal-content");

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  // Check if we're on the products page
  if (document.getElementById("products-grid")) {
    renderProducts();
  }

  // Setup modal event listeners
  setupModalListeners();
});

// Setup Modal Event Listeners
function setupModalListeners() {
  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
  }

  if (cancelBtn) {
    cancelBtn.addEventListener("click", closeModal);
  }

  if (orderForm) {
    orderForm.addEventListener("submit", handleFormSubmit);
  }

  if (quantityInput) {
    quantityInput.addEventListener("change", updateTotalPrice);
  }

  // Close modal when clicking outside
  if (orderModal) {
    orderModal.addEventListener("click", (e) => {
      if (e.target === orderModal) {
        closeModal();
      }
    });
  }
}

// Render Products
function renderProducts() {
  const productsGrid = document.getElementById("products-grid");

  if (!productsGrid || typeof products === "undefined") {
    console.error("Products grid or products data not found");
    return;
  }

  productsGrid.innerHTML = products
    .map(
      (product) => `
        <div class="product-card" onclick="openOrderModal(${product.id})">
            <div class="product-image">
                <img src="${product.imageUrl}" alt="${
        product.name
      }" onerror="this.style.display='none'">

            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                
                <div class="product-composition">
                    <p>Thành phần:</p>
                    <p>${product.composition.join(", ")}</p>
                </div>
                
                <div class="product-benefits">
                    <p>Lợi ích:</p>
                    <div>
                        ${product.benefits
                          .map(
                            (benefit) =>
                              `<span class="benefit-tag">${benefit}</span>`
                          )
                          .join("")}
                    </div>
                </div>
                
                <div class="product-footer">
                    <span class="product-price">${product.price.toLocaleString()}₫</span>
                    <button class="btn-primary" onclick="event.stopPropagation(); openOrderModal(${
                      product.id
                    })">
                        <span>🛒 Đặt</span>
                    </button>
                </div>
            </div>
        </div>
    `
    )
    .join("");
}

// Open Order Modal
function openOrderModal(productId) {
  selectedProduct = products.find((p) => p.id === productId);

  if (!selectedProduct) {
    console.error("Product not found");
    return;
  }

  currentQuantity = 1;
  currentFormData = { name: "", phone: "", address: "" };

  // Update modal content
  document.getElementById(
    "modal-title"
  ).textContent = `Đặt ${selectedProduct.name}`;
  document.getElementById("product-name-display").textContent =
    selectedProduct.name;
  document.getElementById("product-composition").textContent =
    selectedProduct.composition.join(", ");
  document.getElementById("product-usage").textContent = selectedProduct.usage;
  document.getElementById("product-dosage").textContent =
    selectedProduct.dosage;

  // Reset form
  if (document.getElementById("customer-name")) {
    document.getElementById("customer-name").value = "";
  }
  if (document.getElementById("customer-phone")) {
    document.getElementById("customer-phone").value = "";
  }
  if (document.getElementById("customer-address")) {
    document.getElementById("customer-address").value = "";
  }

  quantityInput.value = 1;
  updateTotalPrice();

  // Show form, hide success message
  if (modalContent) {
    modalContent.style.display = "block";
  }
  if (successMessage) {
    successMessage.classList.remove("show");
    successMessage.style.display = "none";
  }

  // Show modal
  orderModal.classList.remove("hidden");
  orderModal.style.display = "flex";
}

// Close Modal
function closeModal() {
  orderModal.classList.add("hidden");
  orderModal.style.display = "none";
  selectedProduct = null;
  currentQuantity = 1;
}

// Update Total Price
function updateTotalPrice() {
  if (!selectedProduct) return;

  currentQuantity = parseInt(quantityInput.value) || 1;
  const totalPrice = selectedProduct.price * currentQuantity;

  const totalPriceElement = document.getElementById("total-price");
  if (totalPriceElement) {
    totalPriceElement.textContent = `${totalPrice.toLocaleString()}₫`;
  }
}

// Handle Form Submit
function handleFormSubmit(e) {
  e.preventDefault();

  if (!selectedProduct) {
    console.error("No product selected");
    return;
  }

  // Get form data
  const name = document.getElementById("customer-name").value;
  const phone = document.getElementById("customer-phone").value;
  const address = document.getElementById("customer-address").value;

  // Validate form
  if (!name || !phone || !address) {
    alert("Vui lòng điền đầy đủ thông tin");
    return;
  }

  // Log order data
  const orderData = {
    productId: selectedProduct.id,
    productName: selectedProduct.name,
    quantity: currentQuantity,
    totalPrice: selectedProduct.price * currentQuantity,
    customerName: name,
    customerPhone: phone,
    customerAddress: address,
    timestamp: new Date().toISOString(),
  };

  console.log("Order submitted:", orderData);

  // Show success message
  if (modalContent) {
    modalContent.style.display = "none";
  }
  if (successMessage) {
    successMessage.style.display = "block";
    successMessage.classList.add("show");
  }

  // Close modal after 2 seconds
  setTimeout(() => {
    closeModal();
  }, 2000);
}

// Navigation Helper (if needed for SPA-like behavior)
function navigateTo(page) {
  window.location.href = page;
}
