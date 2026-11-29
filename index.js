//variables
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

//functions
function deleteProduct(id) {
  products = products.filter((product) => {
    return product.id !== id;
  });

  renderingProducts();
}
function renderingProducts() {
  productList.innerHTML = "";
  products.forEach((product) => {
    const row = document.createElement("tr");

    row.innerHTML = `
    <td>${product.id}</td>
    <td>${product.name}</td>
    <td>${product.price}$</td>
    <td>${product.quantity}</td>
    <td>${product.category}</td>
    <td>${product.isAvailable ? "In Stock" : "Out of Stock"}</td>
    <td>s
      <button class="edit-btn">Edit</button>
      <button class="delete-btn">Delete</button>
    </td>`;

    productList.appendChild(row);
    const deleteBtn = row.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", () => {
      deleteProduct(product.id);
      console.log(products);
    });
  });
}

//running code
renderingProducts();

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
  const newProduct = {
    id: Date.now(),
    name: name,
    price: price,
    quantity: quantity,
    category: category,
    isAvailable: quantity > 0,
  };

  products.push(newProduct);
  renderingProducts();
  productForm.reset();
});
