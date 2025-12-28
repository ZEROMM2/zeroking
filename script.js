// شاشة الترحيب
setTimeout(() => {
    const splash = document.getElementById("splash");
    const main = document.getElementById("main");
    
    if (splash) splash.style.display = "none";
    if (main) main.classList.remove("hidden");
    
    // تحميل المنتجات بعد إخفاء الشاشة
    setTimeout(loadProducts, 100);
}, 3000);

// ========== كل المنتجات الأصلية كما في الصورة ==========
const products = [
    // VIP والأدوات الخاصة
    { id: 1, name: "VIP Steal A Brainrot", priceUSD: 8.99, oldPriceUSD: 16.07, category: "رتب خاصة", rarity: "vip" },
    { id: 2, name: "Santa's Sleigh Steal A Brainrot", priceUSD: 32.99, oldPriceUSD: 58.99, category: "مركبات", rarity: "legendary" },
    { id: 3, name: "Laser Gun Steal A Brainrot", priceUSD: 13.99, oldPriceUSD: 24.99, category: "أسلحة", rarity: "epic" },
    { id: 4, name: "Ban Hammer Steal A Brainrot", priceUSD: 27.99, oldPriceUSD: 49.99, category: "أدوات", rarity: "epic" },
    { id: 5, name: "Admin Panel Steal A Brainrot", priceUSD: 139.99, oldPriceUSD: 249.99, category: "رتب خاصة", rarity: "vip" },
    
    // الحيوانات والعناصر الأساسية
    { id: 6, name: "Swaggy Bros", priceUSD: 21.99, oldPriceUSD: null, category: "حيوانات", rarity: "rare" },
    { id: 7, name: "Los Candies", priceUSD: 9.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    { id: 8, name: "Lucky Block - Festive", priceUSD: 7.99, oldPriceUSD: null, category: "مكعبات", rarity: "common" },
    { id: 9, name: "Los 25", priceUSD: 11.99, oldPriceUSD: null, category: "حيوانات", rarity: "rare" },
    { id: 10, name: "Reinito Sleighito", priceUSD: 109.99, oldPriceUSD: null, category: "مركبات", rarity: "legendary" },
    
    // المزيد من الحيوانات
    { id: 11, name: "Festive 67", priceUSD: 94.99, oldPriceUSD: null, category: "حيوانات", rarity: "epic" },
    { id: 12, name: "La Ginger Sekolah", priceUSD: 30.99, oldPriceUSD: null, category: "حيوانات", rarity: "rare" },
    { id: 13, name: "Chimnino", priceUSD: 7.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    { id: 14, name: "La Vacca Prese Presente", priceUSD: 5.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    { id: 15, name: "Los Cucarachas", priceUSD: 5.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    
    // المنتجات الأكثر طلباً
    { id: 16, name: "Spooky and Pumpky", priceUSD: 89.99, oldPriceUSD: null, category: "حيوانات", rarity: "legendary" },
    { id: 17, name: "Burrito Bandito", priceUSD: 12.99, oldPriceUSD: null, category: "حيوانات", rarity: "rare" },
    { id: 18, name: "Eviledon", priceUSD: 24.99, oldPriceUSD: null, category: "حيوانات", rarity: "epic" },
    { id: 19, name: "Los Tacoritas", priceUSD: 34.99, oldPriceUSD: null, category: "حيوانات", rarity: "epic" },
    { id: 20, name: "Spaghetti Tualetti", priceUSD: 49.99, oldPriceUSD: null, category: "حيوانات", rarity: "epic" },
    
    // المزيد من المنتجات المميزة
    { id: 21, name: "Nuclearo Dinossauro", priceUSD: 27.99, oldPriceUSD: null, category: "حيوانات", rarity: "epic" },
    { id: 22, name: "Perrito Burrito", priceUSD: 9.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    { id: 23, name: "Blackhole Goat", priceUSD: 9.99, oldPriceUSD: null, category: "حيوانات", rarity: "rare" },
    { id: 24, name: "Graipuss Medussi", priceUSD: 9.99, oldPriceUSD: null, category: "حيوانات", rarity: "rare" },
    { id: 25, name: "Los Combinasionas", priceUSD: 18.99, oldPriceUSD: null, category: "حيوانات", rarity: "rare" },
    
    // الأكثر مبيعاً
    { id: 26, name: "La Spooky Grande", priceUSD: 22.99, oldPriceUSD: null, category: "حيوانات", rarity: "epic" },
    { id: 27, name: "Los Jobcitos", priceUSD: 7.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    { id: 28, name: "La Secret Combinasion", priceUSD: 49.99, oldPriceUSD: null, category: "حيوانات", rarity: "legendary" },
    { id: 29, name: "La Vacca Jacko Linterino", priceUSD: 7.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    
    // المنتجات المتبقية (نضيف عينة، يمكن إضافة الباقي)
    { id: 30, name: "Los 67", priceUSD: 14.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    { id: 31, name: "Chicleteirina Bicicleteirina", priceUSD: 6.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    { id: 32, name: "Lucky Block - Los", priceUSD: 7.99, oldPriceUSD: null, category: "مكعبات", rarity: "common" },
    { id: 33, name: "Vulturino", priceUSD: 6.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    { id: 34, name: "Frankentteo", priceUSD: 6.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    
    { id: 35, name: "Dragon Cannelloni", priceUSD: 349.99, oldPriceUSD: null, category: "حيوانات", rarity: "legendary" },
    { id: 36, name: "To to to Sahur", priceUSD: 9.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    { id: 37, name: "Perrito Burrito", priceUSD: 9.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    { id: 38, name: "Los Karkeritos", priceUSD: 9.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    { id: 39, name: "Nuclearo Dinossauro", priceUSD: 27.99, oldPriceUSD: null, category: "حيوانات", rarity: "epic" },
    
    { id: 40, name: "Chachechi", priceUSD: 7.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    { id: 41, name: "Tacorita Bicicleta", priceUSD: 33.99, oldPriceUSD: null, category: "حيوانات", rarity: "rare" },
    { id: 42, name: "Mariachi Corazoni", priceUSD: 17.99, oldPriceUSD: null, category: "حيوانات", rarity: "rare" },
    { id: 43, name: "Los Chicleteiras", priceUSD: 25.99, oldPriceUSD: null, category: "حيوانات", rarity: "rare" },
    { id: 44, name: "Quesadilla Crocodila", priceUSD: 6.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    
    { id: 45, name: "La Cucaracha", priceUSD: 9.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    { id: 46, name: "Torrtuginni Dragonfrutini", priceUSD: 7.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    { id: 47, name: "Extinct Matteo", priceUSD: 8.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    { id: 48, name: "La Extinct Grande", priceUSD: 25.99, oldPriceUSD: null, category: "حيوانات", rarity: "rare" },
    { id: 49, name: "Guerriro Digitale", priceUSD: 8.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" },
    
    { id: 50, name: "67", priceUSD: 8.99, oldPriceUSD: null, category: "حيوانات", rarity: "common" }
    // يمكن إضافة المزيد حسب الصورة...
];

// إضافة أوصاف للمنتجات
products.forEach(product => {
    if (!product.description) {
        const categories = {
            "رتب خاصة": "ميزات خاصة في اللعبة",
            "حيوانات": "حيوان أليف لماب السرقة",
            "أسلحة": "سلاح قوي للعبة",
            "مركبات": "مركبة سريعة وفريدة",
            "أدوات": "أداة مفيدة في اللعبة",
            "مكعبات": "مكعب حظ يعطيك هدايا"
        };
        
        const rarityDesc = {
            "vip": "👑 منتج VIP حصري",
            "legendary": "⭐ منتج أسطوري نادر",
            "epic": "🟣 منتج ملحمي قوي",
            "rare": "🔵 منتج نادر وجميل",
            "common": "🟢 منتج عادي وشائع"
        };
        
        product.description = `${categories[product.category] || "منتج مميز"}. ${rarityDesc[product.rarity] || ""}`;
    }
    
    // إضافة صور افتراضية حسب النوع
    if (!product.image) {
        const colors = {
            "vip": "FF69B4",
            "legendary": "FFD700",
            "epic": "9B30FF", 
            "rare": "4169E1",
            "common": "32CD32"
        };
        
        const color = colors[product.rarity] || "4CAF50";
        const text = encodeURIComponent(product.name.substring(0, 15));
        product.image = `https://via.placeholder.com/300x200/${color}/fff?text=${text}`;
    }
});

// أسعار الصرف
const exchangeRates = {
    usd: { rate: 1, symbol: "$" },
    egp: { rate: 48.5, symbol: "ج.م" },
    kwd: { rate: 0.307, symbol: "د.ك" }
};

let currentCurrency = 'usd';

// تحويل السعر
function convertPrice(priceUSD, currency) {
    const rate = exchangeRates[currency].rate;
    const symbol = exchangeRates[currency].symbol;
    const convertedPrice = (priceUSD * rate).toFixed(2);
    return `${convertedPrice} ${symbol}`;
}

// تبديل العملة
function switchCurrency(currency) {
    currentCurrency = currency;
    
    // تحديث الأزرار
    document.querySelectorAll('.currency-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // تحديد الزر النشط
    const activeBtn = document.querySelector(`.currency-btn[onclick*="${currency}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    
    // إعادة تحميل المنتجات
    loadProducts();
}

// تحميل المنتجات
function loadProducts() {
    const productsGrid = document.getElementById("productsGrid");
    
    if (!productsGrid) {
        console.error("❌ لم يتم العثور على productsGrid!");
        return;
    }
    
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const currentPrice = convertPrice(product.priceUSD, currentCurrency);
        const oldPrice = product.oldPriceUSD ? 
            convertPrice(product.oldPriceUSD, currentCurrency) : null;
        
        const productCard = document.createElement("div");
        productCard.className = "product-card";
        
        // إضافة فئة حسب الجودة للتصميم
        productCard.classList.add(`rarity-${product.rarity}`);
        
        productCard.innerHTML = `
            <div class="product-badge rarity-${product.rarity}">
                ${getRarityLabel(product.rarity)}
            </div>
            <img src="${product.image}" class="product-image" alt="${product.name}"
                 onerror="this.src='https://via.placeholder.com/300x200/4CAF50/fff?text=${encodeURIComponent(product.name.substring(0, 15))}'">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-category">${product.category}</div>
                <div class="product-prices">
                    <span class="product-price">${currentPrice}</span>
                    ${oldPrice ? `<span class="original-price">${oldPrice}</span>` : ''}
                </div>
                <button class="buy-btn" onclick="buyProduct(${product.id})">
                    <i class="fas fa-shopping-cart"></i> شراء الآن
                </button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
}

// الحصول على تسمية الجودة
function getRarityLabel(rarity) {
    const labels = {
        "vip": "👑 VIP",
        "legendary": "⭐ أسطوري",
        "epic": "🟣 ملحمي",
        "rare": "🔵 نادر",
        "common": "🟢 عادي"
    };
    return labels[rarity] || rarity;
}

// دالة الشراء
function buyProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const currentPrice = convertPrice(product.priceUSD, currentCurrency);
    const priceUSD = convertPrice(product.priceUSD, 'usd');
    const priceEGP = convertPrice(product.priceUSD, 'egp');
    const priceKWD = convertPrice(product.priceUSD, 'kwd');
    
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        padding: 20px;
    `;
    
    modal.innerHTML = `
        <div style="
            background: white;
            padding: 30px;
            border-radius: 20px;
            max-width: 500px;
            width: 100%;
            text-align: center;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        ">
            <h2 style="color: #333; margin-bottom: 20px;">
                <i class="fas fa-shopping-cart"></i> تأكيد الشراء
            </h2>
            
            <div style="
                background: #f9f9f9;
                padding: 20px;
                border-radius: 15px;
                margin-bottom: 25px;
                text-align: right;
            ">
                <p style="margin: 10px 0;">
                    <strong>المنتج:</strong> ${product.name}
                </p>
                <p style="margin: 10px 0;">
                    <strong>السعر الحالي:</strong> 
                    <span style="color: #4CAF50; font-weight: bold;">${currentPrice}</span>
                </p>
                <p style="margin: 10px 0;">
                    <strong>بالدولار:</strong> ${priceUSD}
                </p>
                <p style="margin: 10px 0;">
                    <strong>بالجنيه المصري:</strong> ${priceEGP}
                </p>
                <p style="margin: 10px 0;">
                    <strong>بالدينار الكويتي:</strong> ${priceKWD}
                </p>
                <p style="margin: 10px 0;">
                    <strong>الفئة:</strong> ${product.category}
                </p>
                <p style="margin: 10px 0;">
                    <strong>المستوى:</strong> 
                    <span style="
                        display: inline-block;
                        padding: 4px 12px;
                        border-radius: 15px;
                        color: white;
                        background: ${getRarityColor(product.rarity)};
                    ">
                        ${getRarityLabel(product.rarity)}
                    </span>
                </p>
            </div>
            
            <input type="text" 
                   id="robloxName" 
                   placeholder="اسمك في Roblox"
                   style="
                       width: 100%;
                       padding: 15px;
                       margin: 15px 0;
                       border: 2px solid #e0e0e0;
                       border-radius: 10px;
                       font-size: 16px;
                       text-align: center;
                   ">
            
            <div style="display: flex; gap: 15px; margin-top: 25px;">
                <button onclick="sendToWhatsApp(${productId})"
                        style="
                            flex: 1;
                            padding: 15px;
                            background: linear-gradient(135deg, #25D366, #128C7E);
                            color: white;
                            border: none;
                            border-radius: 10px;
                            font-weight: bold;
                            font-size: 16px;
                            cursor: pointer;
                        ">
                    <i class="fab fa-whatsapp"></i> إرسال للواتساب
                </button>
                
                <button onclick="this.parentElement.parentElement.parentElement.remove()"
                        style="
                            flex: 1;
                            padding: 15px;
                            background: #f44336;
                            color: white;
                            border: none;
                            border-radius: 10px;
                            font-weight: bold;
                            font-size: 16px;
                            cursor: pointer;
                        ">
                    <i class="fas fa-times"></i> إلغاء
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// الحصول على لون الجودة
function getRarityColor(rarity) {
    const colors = {
        "vip": "#FF69B4",
        "legendary": "#FFD700",
        "epic": "#9B30FF",
        "rare": "#4169E1",
        "common": "#32CD32"
    };
    return colors[rarity] || "#4CAF50";
}

// إرسال للواتساب
function sendToWhatsApp(productId) {
    const product = products.find(p => p.id === productId);
    const robloxName = document.getElementById('robloxName').value.trim();
    const currentPrice = convertPrice(product.priceUSD, currentCurrency);
    const priceUSD = convertPrice(product.priceUSD, 'usd');
    const priceEGP = convertPrice(product.priceUSD, 'egp');
    const priceKWD = convertPrice(product.priceUSD, 'kwd');
    
    if (!robloxName) {
        alert("⚠️ يرجى كتابة اسمك في Roblox");
        return;
    }
    
    // رسالة الطلب
    const message = encodeURIComponent(
        `🛍️ *طلب شراء جديد من موقع عزوز الكويتي*\n\n` +
        `📦 *المنتج:* ${product.name}\n` +
        `💰 *السعر:* ${currentPrice}\n` +
        `💵 *بالدولار:* ${priceUSD}\n` +
        `🇪🇬 *بالجنيه المصري:* ${priceEGP}\n` +
        `🇰🇼 *بالدينار الكويتي:* ${priceKWD}\n` +
        `🏷️ *الفئة:* ${product.category}\n` +
        `⭐ *المستوى:* ${getRarityLabel(product.rarity)}\n` +
        `👤 *اسم المشتري في Roblox:* ${robloxName}\n\n` +
        `🚀 *الرجاء تأكيد الطلب والدفع.*`
    );
    
    // رقم الواتساب
    const whatsappNumber = "21623688457";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    
    // إغلاق النافذة
    document.querySelector('div[style*="position: fixed"]')?.remove();
    
    // فتح الواتساب
    window.open(whatsappUrl, '_blank');
}

// فتح الواتساب مباشرة
function openWhatsApp() {
    const whatsappNumber = "21623688457";
    const message = encodeURIComponent("مرحباً عزوز 👋\n\nأريد استفسار عن منتجاتك في متجر ماب السرقة.");
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
}

// البحث
function filterProducts() {
    const searchInput = document.getElementById("searchInput");
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase();
    const productsGrid = document.getElementById("productsGrid");
    
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px;">
                <i class="fas fa-search" style="font-size: 4rem; color: #ddd; margin-bottom: 20px;"></i>
                <h3 style="color: #666;">لا توجد منتجات تطابق البحث</h3>
                <p style="color: #888;">حاول البحث بكلمات أخرى</p>
            </div>
        `;
        return;
    }
    
    // عرض المنتجات المفلترة
    filteredProducts.forEach(product => {
        const currentPrice = convertPrice(product.priceUSD, currentCurrency);
        const oldPrice = product.oldPriceUSD ? 
            convertPrice(product.oldPriceUSD, currentCurrency) : null;
        
        const productCard = document.createElement("div");
        productCard.className = "product-card";
        productCard.classList.add(`rarity-${product.rarity}`);
        
        productCard.innerHTML = `
            <div class="product-badge rarity-${product.rarity}">
                ${getRarityLabel(product.rarity)}
            </div>
            <img src="${product.image}" class="product-image" alt="${product.name}">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-category">${product.category}</div>
                <div class="product-prices">
                    <span class="product-price">${currentPrice}</span>
                    ${oldPrice ? `<span class="original-price">${oldPrice}</span>` : ''}
                </div>
                <button class="buy-btn" onclick="buyProduct(${product.id})">
                    <i class="fas fa-shopping-cart"></i> شراء الآن
                </button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
}

// تحميل المنتجات عند فتح الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // تحميل المنتجات بعد 100 مللي ثانية للتأكد من تحميل الصفحة
    setTimeout(loadProducts, 100);
});