document.addEventListener("DOMContentLoaded", () => {
    window.addEventListener("load", () => {
        const splash = document.getElementById("splash");

        setTimeout(() => {
            splash.style.display = "none";
        }, 3000);
    });
    const container = document.querySelector(".cards");
    const cartCountEl = document.getElementById("cart-count");
    const cartBtn = document.getElementById("cartBtn");

    const cartModalBox = document.getElementById("cartModalBox");
    const cartOverlayBox = document.getElementById("cartOverlayBox");
    const cartItemsList = document.getElementById("cartItemsList");
    const closeCartBox = document.getElementById("closeCartBox");
    const clearCartBtn = document.getElementById("clearCartBtn");

    let cart = [];
    const foodData = [
        {
            veg: false,
            price: 250,
            imageClass: "card-pic-1",
            heading: "ITEMS AT ₹ 59",
            name: "Pizza hut",
            rating: 4.2,
            time: "50-55 mins",
            category: "Pizzas",
            location: "Parasia Road"
        },
        {
            veg: false,
            price: 350,
            imageClass: "card-pic-2",
            heading: "",
            name: "Roof 5",
            rating: 4.2,
            time: "60-65 mins",
            category: "Indian",
            location: "Chhindwara Locality"
        },
        {
            veg: true,
            price: 200,
            imageClass: "card-pic-3",
            heading: "₹66 OFF ABOVE ₹199",
            name: "Indian Cofee House",
            rating: 4.4,
            time: "40-45 mins",
            category: "South Indian,Chinese,Fast Food,..",
            location: "Khajri Chowk"
        },
        {
            veg: true,
            price: 220,
            imageClass: "card-pic-4",
            heading: "",
            name: "Yummy Better",
            rating: 4.2,
            time: "55-60 mins",
            category: "South Indian Fast Food",
            location: "Chhindwara City"
        },
        {
            veg: false,
            price: 500,
            imageClass: "card-pic-5",
            heading: "₹250 OFF ABOVE ₹999",
            name: "Tasty Talk",
            rating: 3.4,
            time: "50-55 mins",
            category: "Chinese,Italian,Pizzas,Pastas,Fast...",
            location: "Parasia Road"
        },
        {
            veg: false,
            price: 300,
            imageClass: "card-pic-6",
            heading: "",
            name: "Pastas By Pizza hut",
            rating: 3.7,
            time: "55-60 mins",
            category: "Pastas",
            location: "Parasia Road"
        },
        {
            veg: false,
            price: 400,
            imageClass: "card-pic-7",
            heading: "",
            name: "Satkar Restaurant",
            rating: 4.4,
            time: "46-51 mins",
            category: "north Indian,South Indian,Indian,...",
            location: "Satkar Chowk"
        },
        {
            veg: false,
            price: 150,
            imageClass: "card-pic-8",
            heading: "₹150 OFF ABOVE ₹399",
            name: "Gupta Bhojnalay",
            rating: 4.8,
            time: "55-60 mins",
            category: "Fast Food,Indian,Beverages",
            location: "Chhindwara Locality"
        },
        {
            veg: false,
            price: 450,
            imageClass: "card-pic-9",
            heading: "",
            name: "Blue chilli Restaurant",
            rating: 4.1,
            time: "60-65 mins",
            category: "North indian,South Indian,Indian,...",
            location: "Prasia Road"
        },
        {
            veg: false,
            price: 180,
            imageClass: "card-pic-10",
            heading: "",
            name: "Madhuban Cafe",
            rating: 4.2,
            time: "50-55 mins",
            category: "Beverages,Street Food,Snacks,...",
            location: "Chhindwara City"
        },
        {
            veg: false,
            price: 600,
            imageClass: "card-pic-11",
            heading: "₹100 OFF ABOVE ₹999",
            name: "The Kitchen Story",
            rating: 3.3,
            time: "60-65 mins",
            category: "Beverages,Street Food,Snacks,...",
            location: "Chhindwara City"
        },
        {
            veg: false,
            price: 550,
            imageClass: "card-pic-12",
            heading: "",
            name: "Thilkana Special",
            rating: 4.4,
            time: "86-91 mins",
            category: "NorthIndian,Chinese,Biryani,Sweet...",
            location: "Chhindwara City"
        }
    ];
    foodData.forEach(item => {
        const div = document.createElement("div");
        div.className = "box";
        div.setAttribute("data-veg", item.veg);
        div.setAttribute("data-price", item.price);
        div.innerHTML = `
        <div class="${item.imageClass}">
            ${item.heading ? `<div class="card-heading">${item.heading}</div>` : ""}
        </div>
        <div class="card-info">
            <div class="name">${item.name}</div>
            <div class="rating">
                <span class="star-box">
                    <i class="fa-solid fa-star"></i>
                </span>
                ${item.rating} • ${item.time}
            </div>
            <div class="text">${item.category}</div>
            <div class="text">${item.location}</div>
        </div>
        `;
        container.appendChild(div);
    });
    let cards = document.querySelectorAll(".box");
    const filterBtn = document.querySelector(".filter");
    const fastBtn = document.querySelectorAll(".btns button")[2];
    const ratingBtn = document.querySelectorAll(".btns button")[3];
    const vegBtn = document.querySelectorAll(".btns button")[4];
    const offersBtn = document.querySelectorAll(".btns button")[5];
    const price300to600Btn = document.querySelectorAll(".btns button")[6];
    const less300Btn = document.querySelectorAll(".btns button")[7];
    filterBtn.addEventListener("click", () => {
        resetCards();
    });
    container.addEventListener("click", (e) => {
        const card = e.target.closest(".box");
        if (!card) return;

        const name = card.querySelector(".name").innerText;

        cart.push(name);
        cartCountEl.innerText = cart.length;

        showToast(name + " added to cart");
    });
    cartBtn.addEventListener("click", () => {
        cartItemsList.innerHTML = "";
        if (cart.length === 0) {
            cartItemsList.innerHTML = "<p>Your cart is empty</p>";
        } else {
            cart.forEach((item, index) => {
                const div = document.createElement("div");
                div.innerHTML = `
                    <span>${item}</span>
                    <span style="cursor:pointer;">&times;</span>
                `;
                div.querySelector("span:last-child").onclick = () => {
                    cart.splice(index, 1);
                    cartCountEl.innerText = cart.length;
                    div.remove();
                };
                cartItemsList.appendChild(div);
            });
        }
        cartModalBox.classList.add("active");
        cartOverlayBox.style.display = "block";
    });
    closeCartBox.addEventListener("click", closeCart);
    cartOverlayBox.addEventListener("click", closeCart);
    function closeCart() {
        cartModalBox.classList.remove("active");
        cartOverlayBox.style.display = "none";
    }
    clearCartBtn.addEventListener("click", () => {
        cart = [];
        cartCountEl.innerText = 0;
        cartItemsList.innerHTML = "<p>Your cart is empty</p>";
    });
    function renderCards(data) {
        container.innerHTML = "";
        data.forEach(item => {
            const div = document.createElement("div");
            div.className = "box";
            div.setAttribute("data-veg", item.veg);
            div.setAttribute("data-price", item.price);
            div.innerHTML = `
        <div class="${item.imageClass}">
            ${item.heading ? `<div class="card-heading">${item.heading}</div>` : ""}
        </div>
        <div class="card-info">
            <div class="name">${item.name}</div>
            <div class="rating">
                <span class="star-box">
                    <i class="fa-solid fa-star"></i>
                </span>
                ${item.rating} • ${item.time}
            </div>
            <div class="text">${item.category}</div>
            <div class="text">${item.location}</div>
        </div>
        `;
            container.appendChild(div);
        });
        cards = document.querySelectorAll(".box");
    }
    function resetCards() {
        cards.forEach(card => card.style.display = "block");
    }
    less300Btn.addEventListener("click", () => {
        resetCards();
        cards.forEach(card => {
            let price = parseInt(card.getAttribute("data-price"));
            if (price >= 300) {
                card.style.display = "none";
            }
        });
    });
    price300to600Btn.addEventListener("click", () => {
        resetCards();
        cards.forEach(card => {
            let price = parseInt(card.getAttribute("data-price"));
            if (price < 300 || price > 600) {
                card.style.display = "none";
            }
        });
    });
    fastBtn.addEventListener("click", () => {
        resetCards();
        cards.forEach(card => {
            let text = card.innerText;
            let timeMatch = text.match(/\d+/);
            let time = timeMatch ? parseInt(timeMatch[0]) : 999;
            if (time > 50) {
                card.style.display = "none";
            }
        });
    });
    ratingBtn.addEventListener("click", () => {
        resetCards();
        cards.forEach(card => {
            let text = card.innerText;
            let ratingMatch = text.match(/\d\.\d/);
            let rating = ratingMatch ? parseFloat(ratingMatch[0]) : 0;

            if (rating < 4) {
                card.style.display = "none";
            }
        });
    });
    vegBtn.addEventListener("click", () => {
        resetCards();
        cards.forEach(card => {
            if (card.getAttribute("data-veg") !== "true") {
                card.style.display = "none";
            }
        });
    });
    offersBtn.addEventListener("click", () => {
        resetCards();
        cards.forEach(card => {
            if (!card.querySelector(".card-heading")) {
                card.style.display = "none";
            }
        });
    });
    const sortBtn = document.querySelector(".sort");
    const sortDropdown = document.getElementById("sortDropdown");
    sortBtn.addEventListener("click", () => {
        sortDropdown.style.display =
            sortDropdown.style.display === "block" ? "none" : "block";
    });
    document.querySelectorAll("#sortDropdown p").forEach(option => {
        option.addEventListener("click", () => {
            const type = option.getAttribute("data-sort");
            let sorted = [...foodData];
            if (type === "rating") {
                sorted.sort((a, b) => b.rating - a.rating);
            }
            if (type === "low") {
                sorted.sort((a, b) => a.price - b.price);
            }
            if (type === "high") {
                sorted.sort((a, b) => b.price - a.price);
            }
            renderCards(sorted);
            sortDropdown.style.display = "none";
        });
    });
    const helpBtn = document.getElementById("helpBtn");
    const sidebar = document.getElementById("helpSidebar");
    const overlay = document.getElementById("overlay");
    helpBtn.addEventListener("click", () => {
        sidebar.classList.add("active");
        overlay.classList.add("active");
    });
    document.querySelector(".close-btn").addEventListener("click", () => {
        sidebar.classList.remove("active");
        overlay.classList.remove("active");
    });
    overlay.addEventListener("click", () => {
        sidebar.classList.remove("active");
        overlay.classList.remove("active");
    });
    const logo = document.querySelector(".logo-click");
    if (logo) {
        logo.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
    document.querySelector(".ps img").addEventListener("click", () => {
        window.open("https://play.google.com/store/apps/details?id=com.done.faasos");
    });
    document.querySelector(".as img").addEventListener("click", () => {
        window.open("https://apps.apple.com/in/app/eatsure-food-delivery/id808796222");
    });
    const signInBtn = document.querySelectorAll(".b")[3]; // ✅ safer
    const loginModal = document.getElementById("loginModal");
    const loginOverlay = document.getElementById("loginOverlay");
    const closeLogin = document.querySelector(".close-login");
    signInBtn.addEventListener("click", () => {
        loginModal.classList.add("active");
        loginOverlay.style.display = "block";
    });
    closeLogin.addEventListener("click", () => {
        loginModal.classList.remove("active");
        loginOverlay.style.display = "none";
    });
    loginOverlay.addEventListener("click", () => {
        loginModal.classList.remove("active");
        loginOverlay.style.display = "none";
    });
    const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    const cards = document.querySelectorAll(".box");

    cards.forEach(card => {
        const name = card.querySelector(".name").innerText.toLowerCase();
        const text = card.innerText.toLowerCase();

        if (name.includes(value) || text.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});
});
function showToast(message) {
    const toast = document.getElementById("cartToast");
    toast.innerText = message;
    toast.style.display = "block";
    setTimeout(() => toast.classList.add("show"), 10);
    setTimeout(() => toast.classList.remove("show"), 2000);
    setTimeout(() => toast.style.display = "none", 2300);
}
document.querySelectorAll(".btn-text").forEach(btn => {
    btn.addEventListener("click", () => {
        const city = btn.getAttribute("data-city");
        const type = btn.getAttribute("data-type");
        let url = "restaurants.html?";
        if (city) {
            url += "city=" + city;
        }
        if (type) {
            url += "type=" + type;
        }
        window.location.href = url;
    });
});