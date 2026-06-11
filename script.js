let cart = 0;

function addToCart() {
    cart++;
    document.getElementById("cart-count").innerText = cart;
}

function addProduct() {

    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;

    if (!name || !price) return;

    const block = document.createElement("div");
    block.className = "product";

    block.innerHTML = `
        <h3>${name}</h3>
        <p>Цена: ${price} ₽</p>
        <button onclick="addToCart()">Купить</button>
    `;

    document.querySelector(".products").appendChild(block);

    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
}