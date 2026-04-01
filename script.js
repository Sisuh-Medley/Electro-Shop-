const mesProduits = [
    // 1-3 Téléphones
    { name: "iPhone 15 Pro Max", price: "1.200 $", img: "iphone15.jpg", cat: "Téléphone" },
    { name: "Samsung S24 Ultra", price: "1.100 $", img: "samsungs24.jpg", cat: "Téléphone" },
    { name: "Google Pixel 8", price: "800 $", img: "pixel8.jpg", cat: "Téléphone" },
    
    // 4-6 Ordinateurs
    { name: "MacBook Pro M3", price: "2.500 $", img: "macbook-pro-m3.jpg", cat: "Ordinateur" },
    { name: "Dell XPS 15", price: "1.800 $", img: "dell.jpg", cat: "Ordinateur" },
    { name: "HP Spectre x360", price: "1.400 $", img: "HP Spectre x360.png", cat: "Ordinateur" },

    // 7-8 Appareils Photo
    { name: "Sony Alpha 7 IV", price: "2.200 $", img: "Sony Alpha 7 IV.jpeg", cat: "Photo" },
    { name: "Canon EOS R6", price: "2.000 $", img: "Canon EOS R6.jpg", cat: "Photo" },

    // 9-10 Montres
    { name: "Apple Watch Ultra", price: "799 $", img: "Apple Watch Ultra.webp", cat: "Montre" },
    { name: "Garmin Fenix 7", price: "600 $", img: "Garmin Fenix 7.jpg", cat: "Montre" },

    // 11-12 Power Bank & Chargeur sans fil
    { name: "Power Bank 30k mAh", price: "80 $", img: "Power Bank 30k mAh.jpg", cat: "Accessoire" },
    { name: "Station Charge Sans Fil", price: "50 $", img: "Station Charge Sans Fil.jpg", cat: "Accessoire" },

    // 13-14 Consoles
    { name: "PlayStation 5 Slim", price: "550 $", img: "PlayStation 5 Slim.jpg", cat: "Console" },
    { name: "Nintendo Switch OLED", price: "350 $", img: "Nintendo Switch OLED.jpg", cat: "Console" },

    // 15-16 Disques / SSD
    { name: "SSD Externe 2To", price: "150 $", img: "SSD Externe 2To.png", cat: "Stockage" },
    { name: "Disque Dur 4To", price: "100 $", img: "Disque Dur 4To.jpeg", cat: "Stockage" },

    // 17-18 Télévisions
    { name: "TV Samsung 65' 4K", price: "900 $", img: "TV Samsung 65' 4K.jpg", cat: "TV" },
    { name: "TV LG OLED 55'", price: "1.200 $", img: "TV LG OLED 55'.jpg", cat: "TV" },

    // 19-20 Chargeurs & Divers
    { name: "Bloc Chargeur 100W", price: "40 $", img: "Bloc Chargeur 100W.jpg", cat: "Accessoire" },
    { name: "Câble HDMI 2.1", price: "25 $", img: "Câble HDMI 2.1.jpg", cat: "Accessoire" }
];

function chargerBoutique() {
    const container = document.getElementById('notre-boutique');
    if(!container) return;

    mesProduits.forEach(item => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${item.img}" alt="${item.name}">
                <p style="color:#64748b; font-size:0.8rem; text-transform:uppercase">${item.cat}</p>
                <h3>${item.name}</h3>
                <span class="price">${item.price}</span>
                <button onclick="allerPayer()" class="btn" style="padding:10px 20px; width:100%">Acheter</button>
            </div>
        `;
    });
}

window.onload = chargerBoutique;