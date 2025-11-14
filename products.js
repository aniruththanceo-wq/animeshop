const products = [
    {
        id: 1,
        name: "Naruto Poster",
        price: 199,
        img: "images/naruto.jpg"
    },
    {
        id: 2,
        name: "One Piece Poster",
        price: 249,
        img: "images/onepiece.jpg"
    },
    {
        id: 3,
        name: "Bleach Poster",
        price: 229,
        img: "images/bleach.jpg"
    },
    {
        id: 4,
        name: "Chainsaw Man Poster",
        price: 259,
        img: "images/csm.jpg"
    }
];

const container = document.getElementById("product-container");

function loadProducts() {
    products.forEach(p => {
        const card = document.createElement("div");
        card.classList.add("product-card", "glow-hover");

        card.innerHTML = `
            <img src="${p.img}" alt="${p.name}" class="product-img shimmer">
            <h3>${p.name}</h3>
            <p class="price">₹${p.price}</p>
            <button class="btn add-btn" onclick="addToWishlist(${p.id})">Add to Wishlist</button>
        `;

        container.appendChild(card);
    });
}

function addToWishlist(id) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const item = products.find(p => p.id === id);

    if (!wishlist.some(w => w.id === id)) {
        wishlist.push(item);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        alert("Added to wishlist!");
    } else {
        alert("Already in wishlist!");
    }
}

loadProducts();
