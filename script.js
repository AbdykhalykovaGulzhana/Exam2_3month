const products = [
    {
        id: 1,
        name: "Футболка",
        image: "https://www.kfu.kg/certain-good/1",
        price: 2000,
        description: "белая, хлопковая",
        rating: 4.5
    },
    {
        id: 2,
        name: "Джинсы",
        image: "https://loverepublic.ru/catalog/odezhda/dzhinsy/",
        price: 4500,
        description: "хлопковые, темно-синие",
        rating: 4.7,
    },
    {
        id: 3,
        name: "Куртка",
        image: "https://www.wildberries.kg/catalog/190139010/detail.aspx",
        price: 8000,
        rating: 4.8
    },
    {
        id: 4,
        name: "Платье",
        price: 6500,
        image: "https://www.wildberries.kg/catalog/tags/plmtbe-zhenskoe-narjadnoe",
        rating: 4.6
    },
    {
        id: 5,
        name: "Кроссовки",
        price: 7000,
        image: "https://intersport.kg/products/shoes_krossovki/?sex=M&brand__in=50",
        description: "удобные",
        rating: 4.9
    },
    {
        id: 6,
        name: "Свитер",
        image: "https://www.wildberries.kg/catalog/261430387/detail.aspx",
        price: 2500,
        description: "теплый",
        rating: 4.4
    },
    {
        id: 7,
        name: "Шорты",
        image: "https://shuclothes.com/ru/man/man-shorts/man-loose-track-shorts-grey",
        price: 1800,
        description: "серые хлопковые",
        rating: 4.3
    },
    {
        id: 8,
        name: "Пальто",
        price: 10000,
        image: "https://www.wildberries.kg/catalog/171144974/detail.aspx",
        description: "теплое, длинное",
        rating: 4.8
    },
    {
        id: 9,
        name: "Рубашка",
        price: 2400,
        image: "https://smartcasuals.ru/product/golubaya-muzhskaya-rubashka-art-3870/",
        description: "хлопковая",
        rating: 4.5
    },
    {
        id: 10,
        name: "Юбка",
        price: 1700,
        image: "https://star-tex.ru/article/notes/kak-nosit-dlinnuyu-yubku-i-ne-viglyadet-skuchno-modnii-gid-2025/?srsltid=AfmBOoqj2-6FxgMr0Iu3WJO9IaId4SIA9-XCcibqnUVhL4bCPdH3AIjS",
        description: "кожаная",
        rating: 4.4
    },
];

let cart = [];

function updateCartCount() {
    document.querySelector("#cart-count").textContent = cart.length;
}
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCartCount();
    renderHome();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartCount();
    renderHome();
}
function buy() {
    alert("Успешно куплено");

    cart = []; // очищаем корзину

    updateCartCount();
}
function renderHome() {
    const app = document.querySelector("#app");

    app.innerHTML = `
    <h2>Магазин одежды</h2>
    <div class="products"></div>`;

    const container = document.querySelector(".products");

    products.forEach(product => {

        const inCart = cart.some(item => item.id === product.id);

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
      <img src="${product.image}">
      <h3>${product.name}</h3>
      <p>${product.price}c</p>
      <p>${product.rating}</p>
      <button class="btn"></button>
    `;

        const button = card.querySelector(".btn");

        // меняем текст кнопки
        button.textContent = inCart
            ? "Убрать из корзины"
            : "Добавить в корзину";

        // обработчик
        button.addEventListener("click", () => {
            if (inCart) {
                removeFromCart(product.id);
            } else {
                addToCart(product.id);
            }
        });

        container.appendChild(card);
    });
    const buyBtn = document.createElement("button");
    buyBtn.textContent = "Купить";

    buyBtn.addEventListener("click", buy);

    app.appendChild(buyBtn);
}
renderHome();
