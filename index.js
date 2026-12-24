// Data ------------------------------------------------------------

// Sample products, used only when nothing has been saved yet
let products = [
  { id: 1, name: "Pizza", price: 12, quantity: 1, category: "Manaviki" },
  { id: 2, name: "Potatoes", price: 2.5, quantity: 3, category: "Manaviki" },
  { id: 3, name: "Tomatoes", price: 3, quantity: 0, category: "Manaviki" },
];
let editingProductId = null;

// Elements --------------------------------------------------------

const productList = document.getElementById("product-list");
const productForm = document.getElementById("product-form");
const productSearch = document.getElementById("product-search");
const nameInput = document.getElementById("product-name");
const priceInput = document.getElementById("product-price");
const quantityInput = document.getElementById("product-quantity");
const categoryInput = document.getElementById("product-category");
const submitBtn = productForm.querySelector('button[type="submit"]');
const cancelBtn = document.getElementById("cancel-btn");
const categoryFilter = document.getElementById("category-filter");
const statusFilter = document.getElementById("status-filter");
const sortSelect = document.getElementById("sort-select");
const emptyMessage = document.getElementById("empty-message");

// Storage ---------------------------------------------------------

function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

function loadProducts() {
  const savedProducts = localStorage.getItem("products");
  if (savedProducts === null) return;

  try {
    products = JSON.parse(savedProducts);
  } catch (error) {
    console.error("Saved products could not be read:", error);
  }
}

// Interface -------------------------------------------------------

function createCell(text) {
  const cell = document.createElement("td");
  cell.textContent = text; // treated as text, never as HTML
  return cell;
}

function createButton(label, className, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function createRow(product) {
  const row = document.createElement("tr");
  const cells = [
    product.name,
    `$${product.price.toFixed(2)}`,
    product.quantity,
    product.category,
    product.quantity > 0 ? "In Stock" : "Out of Stock",
  ].map(createCell);

  const actions = document.createElement("td");
  actions.append(
    createButton("Edit", "edit-btn", () => editProduct(product.id)),
    createButton("Delete", "delete-btn", () => deleteProduct(product.id)),
  );

  // Class names so CSS can colour the status
  cells[4].className = product.quantity > 0 ? "in-stock" : "out-of-stock";

  row.append(...cells, actions);
  return row;
}

// Returns the products that match the search and filters, in the chosen order
function getVisibleProducts() {
  const query = productSearch.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const status = statusFilter.value;

  const sorters = {
    newest: (a, b) => b.id - a.id,
    name: (a, b) => a.name.localeCompare(b.name),
    "price-low": (a, b) => a.price - b.price,
    "price-high": (a, b) => b.price - a.price,
    quantity: (a, b) => a.quantity - b.quantity,
  };

  return products
    .filter((product) => product.name.toLowerCase().includes(query))
    .filter((product) => category === "all" || product.category === category)
    .filter(
      (product) =>
        status === "all" || (status === "in") === product.quantity > 0,
    )
    .sort(sorters[sortSelect.value]);
}

// Builds the category list from the products, keeping the current choice
function renderCategories() {
  const selected = categoryFilter.value;
  const categories = [
    ...new Set(products.map((product) => product.category)),
  ].sort();

  categoryFilter.replaceChildren(
    new Option("All", "all"),
    ...categories.map((category) => new Option(category, category)),
  );
  categoryFilter.value = categories.includes(selected) ? selected : "all";
}

function renderSummary() {
  const totalValue = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0,
  );
  const outOfStock = products.filter(
    (product) => product.quantity === 0,
  ).length;

  document.getElementById("total-products").textContent = products.length;
  document.getElementById("total-value").textContent =
    `$${totalValue.toFixed(2)}`;
  document.getElementById("out-of-stock").textContent = outOfStock;
}

function renderProducts() {
  renderCategories();
  renderSummary();

  const rows = getVisibleProducts().map(createRow);
  productList.replaceChildren(...rows);
  emptyMessage.hidden = rows.length > 0;
}

function resetForm() {
  productForm.reset();
  editingProductId = null;
  submitBtn.textContent = "Add product";
  cancelBtn.hidden = true;
}

// Actions ---------------------------------------------------------

function editProduct(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;

  editingProductId = id;
  nameInput.value = product.name;
  priceInput.value = product.price;
  quantityInput.value = product.quantity;
  categoryInput.value = product.category;
  submitBtn.textContent = "Save changes";
  cancelBtn.hidden = false;
  nameInput.focus();
}

function deleteProduct(id) {
  // Stop here if the user presses Cancel
  if (!confirm("Delete this product?")) return;

  products = products.filter((product) => product.id !== id);
  if (id === editingProductId) resetForm();
  saveProducts();
  renderProducts();
}

function handleSubmit(event) {
  event.preventDefault();

  const formData = {
    name: nameInput.value.trim(),
    price: priceInput.valueAsNumber,
    quantity: quantityInput.valueAsNumber,
    category: categoryInput.value.trim(),
  };

  // "required" accepts spaces only, so check the trimmed text too
  if (formData.name === "" || formData.category === "") {
    alert("Please enter a product name and category.");
    return;
  }

  if (editingProductId === null) {
    products.push({ id: Date.now(), ...formData });
  } else {
    products = products.map((product) =>
      product.id === editingProductId ? { ...product, ...formData } : product,
    );
  }

  saveProducts();
  renderProducts();
  resetForm();
}

// Start -----------------------------------------------------------

productForm.addEventListener("submit", handleSubmit);
cancelBtn.addEventListener("click", resetForm);
productSearch.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
statusFilter.addEventListener("change", renderProducts);
sortSelect.addEventListener("change", renderProducts);
loadProducts();
renderProducts();
