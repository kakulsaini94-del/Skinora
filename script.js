document.getElementById("skinQuiz").addEventListener("submit", function(e) {

    e.preventDefault();

    let answers = [
        document.querySelector('input[name="q1"]:checked').value,
        document.querySelector('input[name="q2"]:checked').value,
        document.querySelector('input[name="q3"]:checked').value
    ];

    let scores = {
        dry: 0,
        oily: 0,
        combination: 0,
        normal: 0
    };

    answers.forEach(answer => {
        scores[answer]++;
    });

    let result = Object.keys(scores).reduce((a, b) =>
        scores[a] >= scores[b] ? a : b
    );

    let descriptions = {
        dry: "Your answers suggest Dry Skin. A gentle cleanser and moisturizer may help.",
        oily: "Your answers suggest Oily Skin. Try a gentle cleanser and lightweight moisturizer.",
        combination: "Your answers suggest Combination Skin. Different areas may need different care.",
        normal: "Your answers suggest Balanced Skin. Maintain a gentle and simple skincare routine."
    };

    document.getElementById("quizResult").innerHTML =
        "<h3>Your Result ♡</h3><p>" +
        descriptions[result] +
        "</p><small>This is a basic self-assessment, not a medical diagnosis.</small>";
});
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;

    document.getElementById("contactResult").innerText =
        "Thank you " + name + "! Your message is ready. ♡";

    this.reset();
});
let cart = [];

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", function() {

        let card = this.closest(".shop-card");
        let name = card.querySelector("h3").innerText;

        let price = Number(
            card.querySelector("h4").innerText.replace(/[^\d]/g, "")
        );

        let existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        this.innerText = "Added ✓";

        setTimeout(() => {
            this.innerText = "Add to Cart ♡";
        }, 1000);

    });

});

function updateCart() {

    let cartItems = document.getElementById("cartItems");
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    } else {

        cartItems.innerHTML = "";

        cart.forEach((item, index) => {

            total += item.price * item.quantity;

            cartItems.innerHTML += `
                <div class="cart-item">
                    <span>
                        ${item.name}<br>
                        ₹${item.price} × ${item.quantity}
                    </span>

                    <div>
                        <button onclick="changeQuantity(${index}, -1)">−</button>
                        <strong>${item.quantity}</strong>
                        <button onclick="changeQuantity(${index}, 1)">+</button>
                    </div>

                    <button onclick="removeItem(${index})">
                        Remove
                    </button>
                </div>
            `;

        });
    }

    document.getElementById("cartTotal").innerText =
        "Total: ₹" + total;
}

function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

document.getElementById("clearCart").addEventListener("click", function() {
    cart = [];
    updateCart();
});



function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

document.getElementById("clearCart").addEventListener("click", function() {
    cart = [];
    updateCart();
});
let searchInput = document.getElementById("productSearch");
let categoryFilter = document.getElementById("categoryFilter");

function filterProducts() {

    let searchValue = searchInput.value.toLowerCase();
    let categoryValue = categoryFilter.value;

    document.querySelectorAll(".shop-card").forEach(card => {

        let name = card.querySelector("h3").innerText.toLowerCase();
        let category = card.dataset.category;

        let matchesSearch = name.includes(searchValue);
        let matchesCategory =
            categoryValue === "all" || category === categoryValue;

        card.style.display =
            matchesSearch && matchesCategory ? "block" : "none";

    });
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
let selectedProduct = null;

document.querySelectorAll(".view-details").forEach(button => {

    button.addEventListener("click", function() {

        let card = this.closest(".shop-card");

        selectedProduct = card.querySelector("h3").innerText;

        document.getElementById("modalImage").src =
            card.querySelector("img").src;

        document.getElementById("modalName").innerText =
            selectedProduct;

        document.getElementById("modalDescription").innerText =
            card.querySelector("p").innerText;

        document.getElementById("modalPrice").innerText =
            card.querySelector("h4").innerText;

        document.getElementById("productModal").style.display = "flex";

    });

});

document.getElementById("closeModal").addEventListener("click", function() {
    document.getElementById("productModal").style.display = "none";
});

document.getElementById("modalAddCart").addEventListener("click", function() {

    let productButton = [...document.querySelectorAll(".shop-card")].find(card =>
        card.querySelector("h3").innerText === selectedProduct
    ).querySelector(".add-cart");

    productButton.click();

    document.getElementById("productModal").style.display = "none";

});