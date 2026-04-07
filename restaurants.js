const params = new URLSearchParams(window.location.search);
const city = params.get("city") || "Bangalore";
document.getElementById("title").innerText =
    "Best restaurants in " + city;
const data = {
    Bangalore: [
        {
            name: "Shaken & Stirred",
            rating: 4.1,
            price: 1500,
            img: "https://images.unsplash.com/photo-1555992336-03a23c6f1b8b?w=600&h=400&fit=crop"
        },
        {
            name: "Sea Rock Restaurant",
            rating: 4.3,
            price: 800,
            img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
        },
        {
            name: "California Burrito",
            rating: 4.5,
            price: 450,
            img: "https://images.unsplash.com/photo-1550547660-d9450f859349"
        }
    ],
    Pune: [
        {
            name: "Spice Garden",
            rating: 4.2,
            price: 700,
            img: "https://images.unsplash.com/photo-1552566626-52f8b828add9"
        },
        {
            name: "Urban Tandoor",
            rating: 4.4,
            price: 900,
            img: "https://images.unsplash.com/photo-1544148103-0773bf10d330"
        },
        {
            name: "Cafe Goodluck",
            rating: 4.3,
            price: 400,
            img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
        }
    ],
    Mumbai: [
        {
            name: "Leopold Cafe",
            rating: 4.4,
            price: 900,
            img: "https://images.unsplash.com/photo-1552566626-52f8b828add9"
        },
        {
            name: "Bademiya",
            rating: 4.6,
            price: 600,
            img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
        },
        {
            name: "Trishna",
            rating: 4.7,
            price: 2000,
            img: "https://images.unsplash.com/photo-1544025162-d76694265947"
        }
    ],
    Delhi: [
        {
            name: "Karim's",
            rating: 4.5,
            price: 700,
            img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&h=400&fit=crop"
        },
        {
            name: "Indian Accent",
            rating: 4.8,
            price: 2500,
            img: "https://images.unsplash.com/photo-1546069901-eacef0df6022?w=600&h=400&fit=crop"
        },
        {
            name: "Saravana Bhavan",
            rating: 4.3,
            price: 300,
            img: "https://images.unsplash.com/photo-1589308078056-f9c91cde6c06?w=600&h=400&fit=crop"
        }
    ],
    Hyderabad: [
        {
            name: "Paradise Biryani",
            rating: 4.6,
            price: 500,
            img: "https://images.unsplash.com/photo-1600891964092-4316c288032e"
        },
        {
            name: "Bawarchi",
            rating: 4.4,
            price: 400,
            img: "https://images.unsplash.com/photo-1552566626-52f8b828add9"
        },
        {
            name: "Cafe Bahar",
            rating: 4.2,
            price: 350,
            img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
        }
    ],

    Chennai: [
        {
            name: "Murugan Idli Shop",
            rating: 4.5,
            price: 200,
            img: "https://images.unsplash.com/photo-1589308078056-f9c91cde6c06"
        },
        {
            name: "Anjappar",
            rating: 4.3,
            price: 600,
            img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
        },
        {
            name: "Barbeque Nation",
            rating: 4.4,
            price: 1200,
            img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
        }
    ],
    Kolkata: [
        {
            name: "Arsalan",
            rating: 4.6,
            price: 500,
            img: "https://images.unsplash.com/photo-1600891964092-4316c288032e"
        },
        {
            name: "Peter Cat",
            rating: 4.5,
            price: 1200,
            img: "https://images.unsplash.com/photo-1555992336-03a23c6f1b8b"
        },
        {
            name: "Flurys",
            rating: 4.4,
            price: 800,
            img: "https://images.unsplash.com/photo-1550547660-d9450f859349"
        }
    ],
    Jaipur: [
        {
            name: "Chokhi Dhani",
            rating: 4.7,
            price: 1500,
            img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
        },
        {
            name: "Handi Restaurant",
            rating: 4.3,
            price: 600,
            img: "https://images.unsplash.com/photo-1552566626-52f8b828add9"
        },
        {
            name: "Tapri Central",
            rating: 4.5,
            price: 400,
            img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
        }
    ]
};
const list = data[city] || data["Bangalore"];
const container = document.getElementById("cards");
container.innerHTML = "";
list.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
        <img src="${item.img}" onerror="this.src='https://via.placeholder.com/300'">
        <div class="card-body">
            <div class="name">${item.name}</div>
            <div class="rating">⭐ ${item.rating}</div>
            <div class="price">₹${item.price}</div>
        </div>
    `;
    container.appendChild(div);
});