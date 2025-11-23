const products = [
    { name: "Laptop", category: "electronics" },
    { name: "Smartphone", category: "electronics" },
    { name: "Headphones", category: "electronics" },
    { name: "T-Shirt", category: "clothing" },
    { name: "Jeans", category: "clothing" },
    { name: "Jacket", category: "clothing" },
    { name: "Smartwatch", category: "electronics" },
    { name: "Sweater", category: "clothing" },
    { name: "Keyboard", category: "electronics" },
    { name: "Shoes", category: "clothing" }
];

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const buttons = document.querySelectorAll(".filter-btn");

function displayProducts(list) {
    productList.innerHTML = "";
    list.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.name;
        productList.appendChild(li);
    });
}

displayProducts(products);

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const category = btn.dataset.category;
        const filtered = category === "all" 
            ? products 
            : products.filter(p => p.category === category);
        displayProducts(filtered);
    });
});

searchInput.addEventListener("keyup", () => {
    const text = searchInput.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(text));
    displayProducts(filtered);
});
