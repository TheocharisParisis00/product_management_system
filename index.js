//variables---------------------------------------------------------------

let products = [
  {
    id: 0,
    name: "pizza",
    price: 12,
    quantity: 1,
    category: "Manaviki",
    isAvailable: true,
  },
  {
    id: 1,
    name: "patata",
    price: 12,
    quantity: 3,
    category: "Manaviki",
    isAvailable: false,
  },
  {
    id: 2,
    name: "patata",
    price: 12,
    quantity: 3,
    category: "Manaviki",
    isAvailable: false,
  },
];
const productList = document.getElementById("product-list");
const productForm = document.getElementById("product-form");
const productSearch = document.getElementById("product-search");
const submitBtn = productForm.querySelector('button[type = "submit"]');
let editingProductId = null;

//functions------------------------------------------------------------

function deleteProduct(id) {
  products = products.filter((product) => {
    return product.id !== id;
  });

  renderingProducts();
  saveProducts();
}

function editProduct(id) {
  const targetProduct = products.find((product) => product.id === id);
  if (!targetProduct) {
    return;
  }
  console.log(editingProductId);
  editingProductId = targetProduct.id;
  console.log(editingProductId);
  document.getElementById("product-name").value = targetProduct.name;
  document.getElementById("product-price").value = targetProduct.price;
  document.getElementById("product-quantity").value = targetProduct.quantity;
  document.getElementById("product-category").value = targetProduct.category;
  submitBtn.textContent = "Save changes";
}

function renderingProducts() {
  productList.innerHTML = "";

  const query = productSearch.value.trim().toLowerCase();
  const visibleProducts = products.filter((product) => {
    const productName = product.name.toLowerCase();
    return productName.includes(query);
  });

  visibleProducts.forEach((product) => {
    const row = document.createElement("tr");
    row.innerHTML = `
    <td>${product.id}</td>
    <td>${product.name}</td>
    <td>${product.price}$</td>
    <td>${product.quantity}</td>
    <td>${product.category}</td>
    <td>${product.isAvailable ? "In Stock" : "Out of Stock"}</td>
    <td>
      <button class="edit-btn">Edit</button>
      <button class="delete-btn">Delete</button>
    </td>`;
    productList.appendChild(row);
    const deleteBtn = row.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", () => {
      deleteProduct(product.id);
      console.log(products);
    });
    const editBtn = row.querySelector(".edit-btn");
    editBtn.addEventListener("click", () => {
      editProduct(product.id);
    });
  });
}

function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

function loadProducts() {
  const saveProducts = localStorage.getItem("products");
  if (saveProducts !== null) {
    products = JSON.parse(saveProducts);
  }
}
//running code-----------------------------------------------------------------------------
loadProducts();
renderingProducts();
productSearch.addEventListener("input", () => {
  renderingProducts();
});
productForm.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log("Form submited");
  const name = document.getElementById("product-name").value.trim();
  const price = document.getElementById("product-price").valueAsNumber;
  const quantity = document.getElementById("product-quantity").valueAsNumber;
  const category = document.getElementById("product-category").value.trim();
  if (name === "" || category === "") {
    alert("Invalid product name or category");
    return;
  }
  if (editingProductId === null) {
    const newProduct = {
      id: Date.now(),
      name: name,
      price: price,
      quantity: quantity,
      category: category,
      isAvailable: quantity > 0,
    };
    products.push(newProduct);
  } else {
    const targetProduct = products.find(
      (product) => product.id === editingProductId,
    );
    if (!targetProduct) {
      alert("Product not Found");
      return;
    }
    targetProduct.name = name;
    targetProduct.price = price;
    targetProduct.quantity = quantity;
    targetProduct.category = category;
    targetProduct.isAvailable = quantity > 0;
  }
  saveProducts();
  renderingProducts();
  productForm.reset();
  editingProductId = null;
  submitBtn.textContent = "Add product";
});
