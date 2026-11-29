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

renderingProducts();
