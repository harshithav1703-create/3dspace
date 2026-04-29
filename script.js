const products = [
    {
        id: 1,
        name: "Magnetic Compass",
        icon: "🧭",
        description: "A magnetic compass used to find direction (North, South, East, West) using Earth's magnetic field. Essential tool for navigation and orientation in outdoor environments.",
        features: [
            "Accurate directional measurement",
            "Durable housing with clear markings",
            "Liquid-filled capsule for smooth needle movement",
            "Ideal for hiking, trekking, and field work",
            "Works without batteries or signal",
            "Lightweight and portable"
        ]
    },
    {
        id: 2,
        name: "MOviscop 6m Viewer",
        icon: "🔬",
        description: "A MOviscop used to view film strips or analyze motion and structure. Compatible with standard 6mm Cassette Format.",
        features: [
            "Produces clean, magnified images",
            "Supports standard 6mm film reels",
            "Built-in lens for clear focus",
            "Simple one-hand operation",
            "Durable and lens-friendly plastic housing",
            "Everything is manual, adjustable, and battery-based"
        ]
    },
    {
        id: 3,
        name: "Solar Lantern",
        icon: "🔦",
        description: "A solar-powered lantern that harvests energy from sunlight and provides illuminated light without electricity. Ideal for camping, outdoor use, and power outages.",
        features: [
            "Light sensing smart LED",
            "Built-in rechargeable battery",
            "Easy to carry — compact storage",
            "Up to 8 hrs of illuminated light",
            "Charging via sunlight for free charging",
            "1200 mAh lithium backup battery",
            "Smart on – Battery backup systems"
        ]
    },
    {
        id: 4,
        name: "Field Compass Pro",
        icon: "🗺️",
        description: "Professional-grade field compass designed for surveyors and outdoor professionals requiring precise bearing measurements.",
        features: [
            "360° graduated rotating bezel",
            "Sighting mirror with alignment line",
            "Declination adjustment for accurate readings",
            "High-contrast markings",
            "Weather-resistant casing"
        ]
    },
    {
        id: 5,
        name: "Portable LED Torch",
        icon: "💡",
        description: "A high-lumen portable torch with multiple brightness modes, suitable for fieldwork, emergencies, and outdoor adventures.",
        features: [
            "3 brightness modes: High, Medium, Low",
            "Shock-resistant aluminium body",
            "Water-resistant to IPX4",
            "Beam range up to 200m",
            "USB-C rechargeable"
        ]
    },
    {
        id: 6,
        name: "Surveying Prism",
        icon: "📐",
        description: "Precision optical prism used in land surveying to reflect the signal from a total station, enabling accurate distance measurements.",
        features: [
            "360° rotation for all-direction measurement",
            "High-quality optical glass",
            "Compatible with most total stations",
            "Durable metal housing",
            "Standard 5/8\" thread mount"
        ]
    }
];

function goTo(page, productId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    if (page === 'detail' && productId != null) {
        renderDetail(productId);
    }
    document.getElementById(page).classList.add('active');
    window.scrollTo(0, 0);
}

function renderGrid() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = products.map(p => `
        <div class="product-card" onclick="goTo('detail', ${p.id})">
            <div class="product-card-placeholder">${p.icon}</div>
            <div class="product-card-name">${p.name}</div>
        </div>
    `).join('');
}

function renderDetail(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    document.getElementById('detailContent').innerHTML = `
        <div class="detail-layout">
            <div class="detail-left">
                <div class="detail-name">${p.name}</div>
                <p class="detail-desc">${p.description}</p>
                <ul class="detail-list">
                    ${p.features.map(f => `<li>${f}</li>`).join('')}
                </ul>
            </div>
            <div class="detail-images">
                <div class="detail-img-placeholder">${p.icon}</div>
                <div class="detail-img-placeholder" style="font-size:1.1rem;color:#8a9abf;">⬛</div>
                <div class="detail-img-placeholder" style="font-size:1.1rem;color:#8a9abf;">⬛</div>
            </div>
        </div>
    `;
}

// Initialize
renderGrid();
