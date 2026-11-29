const products = [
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
    id: 1,
    name: "patata",
    price: 12,
    quantity: 3,
    category: "Manaviki",
    isAvailable: false,
  },
];

const productList = document.getElementById("product-list");

products.forEach((product) => {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${product.id}</td>
    <td>${product.name}</td>
    <td>${product.price}$</td>
    <td>${product.quantity}</td>
    <td>${product.category}</td>
    <td>${product.isAvailable ? "In Stock" : "Out of Stock"}</td>
    <td></td>`;

  productList.appendChild(row);
});
