// ============================================================
// Al Rifai Market | Pi Network E-Commerce (V17 - Ultimate Admin)
// ============================================================

const TRANSLATIONS = {
    ar: {
        home: 'الرئيسية', categories: 'الأقسام', search: 'البحث', account: 'حسابي', more: 'الإعدادات', cart: 'السلة', orders: 'طلباتي',
        checkout: 'إتمام الطلب', total: 'الإجمالي', shippingInfo: 'بيانات التوصيل', fullName: 'الاسم الكامل', phone: 'رقم الهاتف', address: 'العنوان', city: 'المدينة',
        confirmPayment: 'تأكيد ودفع بـ', addToCart: 'أضف للسلة', buyNow: 'شراء الآن', searchPlaceholder: 'ابحث عن منتجات...', topRated: 'مختارات المتجر', featuredProducts: 'منتجات مميزة',
        shopByCategory: 'تسوّق حسب القسم', viewAll: 'عرض الكل ←', perfumes: 'عطور', electronics: 'إلكترونيات', phones: 'تلفونات', accessories: 'اكسسوارات', clothes: 'ملابس',
        orderSuccess: 'تم تقديم الطلب بنجاح!', orderError: 'خطأ في الدفع، حاول مرة أخرى', creatingPayment: 'جارٍ إنشاء طلب الدفع...', cartEmpty: 'السلة فارغة',
        login: 'تسجيل الدخول بـ Pi', register: 'إنشاء حساب', registerTitle: 'إنشاء حساب جديد', registerDesc: 'أنشئ ملفك لمتابعة طلباتك وتفضيلاتك', email: 'البريد الإلكتروني', password: 'كلمة المرور', createAccount: 'إنشاء الحساب', alreadyHaveAccount: 'لديك حساب بالفعل؟ تسجيل الدخول', logout: 'تسجيل الخروج',
        terms: 'شروط الاستخدام', privacy: 'سياسة الخصوصية', about: 'من نحن', support: 'الدعم الفني', country: 'تغيير الدولة', language: 'اللغة', adminDashboard: 'لوحة تحكم المدير', continueShopping: 'متابعة التسوق ←', searchResult: 'نتائج البحث عن: ', noOrders: 'لا توجد طلبات حالية.',
        adminProducts: 'إدارة المنتجات', adminSecurity: 'تغيير الرقم السري', save: 'حفظ', cancel: 'إلغاء', addNewProduct: 'إضافة منتج جديد', editProduct: 'تعديل المنتج', deleteProduct: 'حذف المنتج', deleteOrder: 'حذف الطلب', archiveOrder: 'نقل إلى الأرشيف', productSaved: 'تم حفظ المنتج وتحديثه فوراً', productDeleted: 'تم حذف المنتج وتحديث القائمة', orderDeleted: 'تم حذف الطلب من السجل', imageRequired: 'اختر صورة من جهازك أولاً', pinUpdated: 'تم تغيير الرقم السري بنجاح', wrongPin: 'الرقم السري غير صحيح',
        egypt: 'مصر', kuwait: 'الكويت', uae: 'الإمارات', deliveryCountry: 'دولة التوصيل', outOfStock: 'نفدت الكمية', stock: 'المخزون', orderStatus: 'حالة الطلب', productImage: 'صورة المنتج', imageUploadHint: 'اختر صورة من الهاتف أو الكمبيوتر', imagePreview: 'معاينة الصورة', saveProduct: 'حفظ المنتج', printOrder: 'طباعة الطلب', exportPDF: 'تصدير التقرير PDF', reportTitle: 'تقرير طلبات Al Rifai Market', adminAccessDenied: 'هذا الحساب غير مصرح له بدخول لوحة المدير', newOrderReceived: 'طلب جديد وصل', viewOrder: 'عرض الطلب', liveMonitoring: 'مراقبة مباشرة', liveMonitoringPaused: 'المراقبة متوقفة', enableSound: 'تفعيل الصوت', soundEnabled: 'الصوت مفعل', exportCSV: 'تصدير Excel', searchOrders: 'ابحث برقم الطلب أو اسم العميل أو التليفون…', noSearchResults: 'لا توجد طلبات مطابقة للبحث.', hiddenFromCustomer: 'محذوف من سجل العميل', invoiceOpened: 'تم فتح الفاتورة في تبويب جديد — يمكنك طباعتها أو حفظها', popupBlocked: 'تعذر فتح تبويب المعاينة. اسمح بالنوافذ المنبثقة ثم حاول مرة أخرى'
    },
    en: {
        home: 'Home', categories: 'Categories', search: 'Search', account: 'Account', more: 'Settings', cart: 'Cart', orders: 'Orders',
        checkout: 'Checkout', total: 'Total', shippingInfo: 'Shipping Info', fullName: 'Full Name', phone: 'Phone Number', address: 'Address', city: 'City',
        confirmPayment: 'Confirm & Pay with', addToCart: 'Add to Cart', buyNow: 'Buy Now', searchPlaceholder: 'Search products...', topRated: 'Store Picks', featuredProducts: 'Featured Products',
        shopByCategory: 'Shop by Category', viewAll: 'View All →', perfumes: 'Perfumes', electronics: 'Electronics', phones: 'Phones', accessories: 'Accessories', clothes: 'Clothing',
        orderSuccess: 'Order placed successfully!', orderError: 'Payment failed, try again', creatingPayment: 'Creating Payment...', cartEmpty: 'Cart is empty',
        login: 'Login with Pi', register: 'Register', registerTitle: 'Create an Account', registerDesc: 'Create your profile to track orders and preferences', email: 'Email', password: 'Password', createAccount: 'Create Account', alreadyHaveAccount: 'Already have an account? Sign in', logout: 'Logout',
        terms: 'Terms of Use', privacy: 'Privacy Policy', about: 'About Us', support: 'Customer Support', country: 'Change Country', language: 'Language', adminDashboard: 'Admin Dashboard', continueShopping: 'Continue shopping →', searchResult: 'Search results for: ', noOrders: 'No active orders right now.',
        adminProducts: 'Manage Products', adminSecurity: 'Change Admin PIN', save: 'Save', cancel: 'Cancel', addNewProduct: 'Add New Product', editProduct: 'Edit Product', deleteProduct: 'Delete Product', deleteOrder: 'Delete Order', archiveOrder: 'Archive Order', productSaved: 'Product saved and updated immediately', productDeleted: 'Product deleted and list updated', orderDeleted: 'Order removed from history', imageRequired: 'Choose an image from your device first', pinUpdated: 'PIN updated successfully', wrongPin: 'Incorrect PIN',
        egypt: 'Egypt', kuwait: 'Kuwait', uae: 'UAE', deliveryCountry: 'Delivery Country', outOfStock: 'Out of stock', stock: 'Stock', orderStatus: 'Order status', productImage: 'Product Image', imageUploadHint: 'Choose an image from your phone or computer', imagePreview: 'Image preview', saveProduct: 'Save Product', printOrder: 'Print Order', exportPDF: 'Export PDF Report', reportTitle: 'Al Rifai Market Orders Report', adminAccessDenied: 'This account is not authorized to access the admin dashboard', newOrderReceived: 'New order received', viewOrder: 'View order', liveMonitoring: 'Live monitoring', liveMonitoringPaused: 'Monitoring paused', enableSound: 'Enable sound', soundEnabled: 'Sound enabled', exportCSV: 'Export Excel', searchOrders: 'Search by order number, customer name or phone…', noSearchResults: 'No orders match your search.', hiddenFromCustomer: 'Deleted from customer history', invoiceOpened: 'Invoice opened in a new tab — you can print or save it', popupBlocked: 'Could not open the preview tab. Allow pop-ups and try again'
    }
};

function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]));
}
function jsArg(value) {
    return esc(String(value ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'"));
}


// ---------- shop settings: delivery country, min order, stock, statuses ----------
const COUNTRIES = [
    { code: 'kuwait', ar: 'الكويت', en: 'Kuwait' },
    { code: 'egypt', ar: 'مصر', en: 'Egypt' },
    { code: 'saudi', ar: 'السعودية', en: 'Saudi Arabia' },
    { code: 'uae', ar: 'الإمارات', en: 'UAE' },
    { code: 'qatar', ar: 'قطر', en: 'Qatar' },
    { code: 'bahrain', ar: 'البحرين', en: 'Bahrain' },
    { code: 'oman', ar: 'عُمان', en: 'Oman' },
    { code: 'jordan', ar: 'الأردن', en: 'Jordan' }
];
const DEFAULT_STOCK = 10;
const ORDER_STATUSES = ['new', 'preparing', 'shipped', 'delivered', 'cancelled'];
function normalizeCountry(value) {
    const v = String(value ?? '').trim().toLowerCase();
    const hit = COUNTRIES.find(c => c.code === v || c.ar === v || c.en.toLowerCase() === v);
    return hit ? hit.code : '';
}
function countryName(code) {
    const c = COUNTRIES.find(x => x.code === normalizeCountry(code));
    return c ? c[currentLang === 'ar' ? 'ar' : 'en'] : String(code || '');
}
function normalizeShopSettings(input) {
    const s = input && typeof input === 'object' ? input : {};
    const min = Number(s.minOrder);
    return {
        deliveryCountry: normalizeCountry(s.deliveryCountry), // '' = not set by admin yet: no restriction
        minOrder: Number.isFinite(min) && min > 0 ? Math.round(min * 100) / 100 : 0
    };
}
function productStock(p) {
    const n = Number(p?.stock);
    return p && p.stock !== undefined && p.stock !== null && Number.isFinite(n) ? Math.max(0, Math.floor(n)) : DEFAULT_STOCK;
}
function normalizeProductsStock(list) {
    return (Array.isArray(list) ? list : []).map(p => ({ ...p, stock: productStock(p) }));
}
function normalizeOrderStatus(status) {
    const s = String(status || '').trim().toLowerCase();
    if (ORDER_STATUSES.includes(s)) return s;
    if (s === 'pending' || s === '') return 'new';
    return 'new';
}
function orderStatusLabel(status) {
    const labels = {
        ar: { new: 'جديد', preparing: 'جاري التجهيز', shipped: 'تم الشحن', delivered: 'تم التوصيل', cancelled: 'ملغي' },
        en: { new: 'New', preparing: 'Preparing', shipped: 'Shipped', delivered: 'Delivered', cancelled: 'Cancelled' }
    };
    return labels[currentLang === 'ar' ? 'ar' : 'en'][normalizeOrderStatus(status)];
}
function deliveryOnlyMessage() {
    return currentLang === 'ar'
        ? `التوصيل متاح في ${countryName(shopSettings.deliveryCountry)} فقط`
        : `Delivery is available in ${countryName(shopSettings.deliveryCountry)} only`;
}
function cartTotalValue() {
    return Math.round(cart.reduce((s, x) => s + Number(x.price || 0), 0) * 100) / 100;
}
function validateCheckoutRules(countryValue) {
    if (shopSettings.deliveryCountry && normalizeCountry(countryValue) !== shopSettings.deliveryCountry) return deliveryOnlyMessage();
    const total = cartTotalValue();
    if (shopSettings.minOrder > 0 && total < shopSettings.minOrder) {
        return currentLang === 'ar'
            ? `الحد الأدنى لقيمة الطلب π ${shopSettings.minOrder.toFixed(2)}`
            : `Minimum order value is π ${shopSettings.minOrder.toFixed(2)}`;
    }
    const counts = {};
    for (const item of cart) counts[String(item.id)] = (counts[String(item.id)] || 0) + 1;
    for (const [id, qty] of Object.entries(counts)) {
        const p = PRODUCTS.find(x => String(x.id) === id);
        if (!p || productStock(p) < qty) {
            return currentLang === 'ar' ? 'نفدت الكمية من أحد المنتجات في السلة' : 'An item in your cart is out of stock';
        }
    }
    return '';
}
function populateCheckoutCountries() {
    const select = document.getElementById('shipCountry');
    if (!select) return;
    const previous = select.value || shopSettings.deliveryCountry;
    select.innerHTML = COUNTRIES.map(c => `<option value="${c.code}">${c[currentLang === 'ar' ? 'ar' : 'en']}</option>`).join('');
    select.value = normalizeCountry(previous) || shopSettings.deliveryCountry || COUNTRIES[0].code;
    updateCheckoutCountryWarning();
}
function updateCheckoutCountryWarning() {
    const select = document.getElementById('shipCountry');
    const warning = document.getElementById('checkoutCountryWarning');
    if (!select || !warning) return;
    const wrong = Boolean(shopSettings.deliveryCountry) && normalizeCountry(select.value) !== shopSettings.deliveryCountry;
    warning.textContent = wrong ? deliveryOnlyMessage() : '';
    warning.classList.toggle('hidden', !wrong);
}

const DEFAULT_PRODUCTS = [
    {
        "id": 1,
        "cat": "perfumes",
        "name_ar": "عطر عود النخبة",
        "name_en": "Oud Elite Perfume",
        "price": 0.6,
        "img": "https://images.unsplash.com/photo-1541643600914-78b084683601?w=700",
        "desc_ar": "عطر شرقي فاخر يدوم طويلاً. مناسب للاستخدام اليومي والمناسبات، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "A luxurious oriental fragrance with long-lasting notes. Suitable for daily wear and occasions; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 2,
        "cat": "perfumes",
        "name_ar": "عطر نسيم المسك",
        "name_en": "Musk Breeze Perfume",
        "price": 0.42,
        "img": "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700",
        "desc_ar": "مزيج ناعم من المسك والزهور البيضاء. مناسب للاستخدام اليومي والمناسبات، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "A soft blend of musk and white florals. Suitable for daily wear and occasions; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 3,
        "cat": "perfumes",
        "name_ar": "عطر ورد الصباح",
        "name_en": "Morning Rose Perfume",
        "price": 0.39,
        "img": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700",
        "desc_ar": "رائحة وردية منعشة للاستخدام اليومي. مناسب للاستخدام اليومي والمناسبات، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "A fresh rose fragrance for everyday wear. Suitable for daily wear and occasions; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 4,
        "cat": "perfumes",
        "name_ar": "عطر العنبر الملكي",
        "name_en": "Royal Amber Perfume",
        "price": 0.75,
        "img": "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=700",
        "desc_ar": "تركيبة دافئة من العنبر والتوابل. مناسب للاستخدام اليومي والمناسبات، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "A warm composition of amber and spices. Suitable for daily wear and occasions; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 5,
        "cat": "perfumes",
        "name_ar": "عطر فانيلا بلوم",
        "name_en": "Vanilla Bloom Perfume",
        "price": 0.35,
        "img": "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=700",
        "desc_ar": "فانيلا كريمية مع لمسات زهرية. مناسب للاستخدام اليومي والمناسبات، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Creamy vanilla with delicate floral accents. Suitable for daily wear and occasions; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 6,
        "cat": "perfumes",
        "name_ar": "عطر ليذر نايت",
        "name_en": "Leather Night Perfume",
        "price": 0.55,
        "img": "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=700",
        "desc_ar": "رائحة جلدية أنيقة للمساء. مناسب للاستخدام اليومي والمناسبات، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "An elegant leather scent for evening wear. Suitable for daily wear and occasions; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 7,
        "cat": "perfumes",
        "name_ar": "عطر الحمضيات النقية",
        "name_en": "Pure Citrus Perfume",
        "price": 0.29,
        "img": "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=700",
        "desc_ar": "انتعاش الحمضيات بطابع عصري. مناسب للاستخدام اليومي والمناسبات، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Modern citrus freshness with a clean finish. Suitable for daily wear and occasions; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 8,
        "cat": "perfumes",
        "name_ar": "عطر ليالي الشرق",
        "name_en": "Eastern Nights Perfume",
        "price": 0.68,
        "img": "https://cdn.youcan.shop/stores/b258524db7097ec97300f645e5d03072/others/VWQOUOmYdxF8KUdCacJDrHQBxZwezVsKX4ZKEGQZ.png",
        "desc_ar": "خليط فاخر من العود والزعفران. مناسب للاستخدام اليومي والمناسبات، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "A rich blend of oud and saffron. Suitable for daily wear and occasions; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 9,
        "cat": "perfumes",
        "name_ar": "عطر نساء كلاسيكي",
        "name_en": "Classic Women Perfume",
        "price": 0.48,
        "img": "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=700",
        "desc_ar": "عطر أنيق بتوازن بين الزهور والفواكه. مناسب للاستخدام اليومي والمناسبات، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Elegant balance of floral and fruity notes. Suitable for daily wear and occasions; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 10,
        "cat": "perfumes",
        "name_ar": "عطر بلو ستيل",
        "name_en": "Blue Steel Cologne",
        "price": 0.44,
        "img": "https://images.unsplash.com/photo-1557170334-a9632e77c6e4?w=700",
        "desc_ar": "كولونيا منعشة بلمسة خشبية. مناسب للاستخدام اليومي والمناسبات، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "A refreshing cologne with woody depth. Suitable for daily wear and occasions; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 11,
        "cat": "electronics",
        "name_ar": "سماعات لاسلكية برو",
        "name_en": "Wireless Earbuds Pro",
        "price": 0.32,
        "img": "https://gucongnghe.com/wp-content/uploads/2020/02/Apple-AirPods-Pro-4.jpg",
        "desc_ar": "صوت واضح وعلبة شحن مدمجة. منتج عملي للاستخدام اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Clear sound with a compact charging case. A practical everyday gadget; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 12,
        "cat": "electronics",
        "name_ar": "سماعة رأس عازلة للضوضاء",
        "name_en": "Noise Cancelling Headphones",
        "price": 0.58,
        "img": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
        "desc_ar": "عزل ضوضاء فعال للاستخدام اليومي. منتج عملي للاستخدام اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Effective noise cancellation for daily use. A practical everyday gadget; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 13,
        "cat": "electronics",
        "name_ar": "ساعة ذكية أكتيف",
        "name_en": "Active Smartwatch",
        "price": 0.49,
        "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
        "desc_ar": "تتبع النشاط والنوم والتنبيهات. منتج عملي للاستخدام اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Tracks activity, sleep, and notifications. A practical everyday gadget; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 14,
        "cat": "electronics",
        "name_ar": "شاحن لاسلكي سريع",
        "name_en": "Fast Wireless Charger",
        "price": 0.18,
        "img": "https://images.unsplash.com/photo-1587033411391-5d9e51cce126?w=700",
        "desc_ar": "شحن سريع ومتوافق مع الهواتف الحديثة. منتج عملي للاستخدام اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Fast charging compatible with modern phones. A practical everyday gadget; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 15,
        "cat": "electronics",
        "name_ar": "مكبر صوت بلوتوث",
        "name_en": "Bluetooth Speaker",
        "price": 0.27,
        "img": "https://ecoae.com/wp-content/uploads/2023/09/popular-bluetooth-speaker.jpg",
        "desc_ar": "صوت قوي وحجم محمول. منتج عملي للاستخدام اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Powerful sound in a portable size. A practical everyday gadget; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 16,
        "cat": "electronics",
        "name_ar": "باور بانك 20000",
        "name_en": "20,000mAh Power Bank",
        "price": 0.22,
        "img": "https://www.2direct.de/media/image/1d/b8/5b/PA0378-2.png",
        "desc_ar": "طاقة احتياطية لشحن أجهزتك. منتج عملي للاستخدام اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Reliable backup power for your devices. A practical everyday gadget; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 17,
        "cat": "electronics",
        "name_ar": "كيبورد ميكانيكي",
        "name_en": "Mechanical Keyboard",
        "price": 0.39,
        "img": "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=700",
        "desc_ar": "مفاتيح سريعة وإضاءة أنيقة. منتج عملي للاستخدام اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Responsive keys with stylish lighting. A practical everyday gadget; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 18,
        "cat": "electronics",
        "name_ar": "شاشة مكتبية 27 بوصة",
        "name_en": "27-inch Desktop Monitor",
        "price": 1.45,
        "img": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=700",
        "desc_ar": "ألوان واضحة ومساحة عمل واسعة. منتج عملي للاستخدام اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Clear colors and a spacious work area. A practical everyday gadget; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 19,
        "cat": "electronics",
        "name_ar": "كاميرا ويب عالية الدقة",
        "name_en": "HD Webcam",
        "price": 0.34,
        "img": "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=700",
        "desc_ar": "مكالمات فيديو واضحة للعمل والدراسة. منتج عملي للاستخدام اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Clear video calls for work and study. A practical everyday gadget; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 20,
        "cat": "electronics",
        "name_ar": "جهاز تحكم ذكي",
        "name_en": "Smart Home Controller",
        "price": 0.41,
        "img": "https://images.unsplash.com/photo-1558008258-3256797b43f3?w=700",
        "desc_ar": "تحكم مركزي في أجهزتك المنزلية. منتج عملي للاستخدام اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Central control for connected home devices. A practical everyday gadget; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 21,
        "cat": "phones",
        "name_ar": "آيفون 15 برو ماكس",
        "name_en": "iPhone 15 Pro Max",
        "price": 8.5,
        "img": "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=700",
        "desc_ar": "هاتف رائد بكاميرا وأداء استثنائي. هاتف بمواصفات قوية للاستخدام اليومي والتصوير، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "A flagship phone with exceptional camera and performance. A capable phone for daily use and photography; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 22,
        "cat": "phones",
        "name_ar": "سامسونج جالاكسي S24 ألترا",
        "name_en": "Samsung Galaxy S24 Ultra",
        "price": 7.2,
        "img": "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=700",
        "desc_ar": "شاشة مذهلة وقلم ذكي وكاميرا احترافية. هاتف بمواصفات قوية للاستخدام اليومي والتصوير، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Brilliant display, smart pen, and pro camera. A capable phone for daily use and photography; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 23,
        "cat": "phones",
        "name_ar": "جوجل بيكسل 8 برو",
        "name_en": "Google Pixel 8 Pro",
        "price": 5.2,
        "img": "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",
        "desc_ar": "تجربة أندرويد ذكية وتصوير متقدم. هاتف بمواصفات قوية للاستخدام اليومي والتصوير، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Smart Android experience with advanced photography. A capable phone for daily use and photography; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 24,
        "cat": "phones",
        "name_ar": "شاومي 14 برو",
        "name_en": "Xiaomi 14 Pro",
        "price": 4.3,
        "img": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",
        "desc_ar": "أداء سريع وتصميم أنيق. هاتف بمواصفات قوية للاستخدام اليومي والتصوير، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Fast performance with an elegant design. A capable phone for daily use and photography; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 25,
        "cat": "phones",
        "name_ar": "ون بلس 12",
        "name_en": "OnePlus 12",
        "price": 4.7,
        "img": "https://images.unsplash.com/photo-1567581935884-3349723552ca?w=700",
        "desc_ar": "شحن سريع وسلاسة عالية. هاتف بمواصفات قوية للاستخدام اليومي والتصوير، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Fast charging with a smooth experience. A capable phone for daily use and photography; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 26,
        "cat": "phones",
        "name_ar": "جالاكسي زد فولد 5",
        "name_en": "Galaxy Z Fold 5",
        "price": 9.0,
        "img": "https://www.dxomark.com/wp-content/uploads/medias/post-154336/Samsung-Galaxy-Z-Fold5_screen_featured-image-packshot-review.jpg",
        "desc_ar": "هاتف قابل للطي للعمل والترفيه. هاتف بمواصفات قوية للاستخدام اليومي والتصوير، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "A foldable phone for work and entertainment. A capable phone for daily use and photography; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 27,
        "cat": "phones",
        "name_ar": "آيفون 13",
        "name_en": "iPhone 13",
        "price": 3.9,
        "img": "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=700",
        "desc_ar": "أداء موثوق وكاميرا ممتازة. هاتف بمواصفات قوية للاستخدام اليومي والتصوير، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Reliable performance and an excellent camera. A capable phone for daily use and photography; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 28,
        "cat": "phones",
        "name_ar": "هاتف ألعاب روج 8",
        "name_en": "ROG Phone 8",
        "price": 6.1,
        "img": "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=700",
        "desc_ar": "أداء قوي للألعاب الثقيلة. هاتف بمواصفات قوية للاستخدام اليومي والتصوير، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Powerful performance for demanding games. A capable phone for daily use and photography; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 29,
        "cat": "phones",
        "name_ar": "ريلمي 12 برو",
        "name_en": "Realme 12 Pro",
        "price": 2.45,
        "img": "https://static.digit.in/default/23c8ba6eaf31fea98e9ad407fd03c6f799b9930a.jpeg",
        "desc_ar": "كاميرا واضحة وتصميم عصري. هاتف بمواصفات قوية للاستخدام اليومي والتصوير، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "A clear camera and modern design. A capable phone for daily use and photography; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 30,
        "cat": "phones",
        "name_ar": "بوكو F6 برو",
        "name_en": "Poco F6 Pro",
        "price": 2.9,
        "img": "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=700",
        "desc_ar": "قوة أداء ممتازة بسعر عملي. هاتف بمواصفات قوية للاستخدام اليومي والتصوير، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Excellent performance at a practical price. A capable phone for daily use and photography; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 31,
        "cat": "accessories",
        "name_ar": "ساعة كرونو فاخرة",
        "name_en": "Luxury Chronograph Watch",
        "price": 1.2,
        "img": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700",
        "desc_ar": "ساعة أنيقة للمناسبات والعمل. إكسسوار أنيق يكمل إطلالتك اليومية، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "An elegant watch for occasions and work. An elegant accessory for your everyday look; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 32,
        "cat": "accessories",
        "name_ar": "حقيبة جلدية كلاسيكية",
        "name_en": "Classic Leather Handbag",
        "price": 0.95,
        "img": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
        "desc_ar": "حقيبة عملية من جلد فاخر. إكسسوار أنيق يكمل إطلالتك اليومية، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "A practical bag made from premium leather. An elegant accessory for your everyday look; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 33,
        "cat": "accessories",
        "name_ar": "نظارة شمسية مستقطبة",
        "name_en": "Polarized Sunglasses",
        "price": 0.28,
        "img": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700",
        "desc_ar": "حماية من الشمس بتصميم عصري. إكسسوار أنيق يكمل إطلالتك اليومية، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Modern design with UV protection. An elegant accessory for your everyday look; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 34,
        "cat": "accessories",
        "name_ar": "حقيبة ظهر مقاومة للماء",
        "name_en": "Water-Resistant Backpack",
        "price": 0.38,
        "img": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
        "desc_ar": "مساحة منظمة للعمل والتنقل. إكسسوار أنيق يكمل إطلالتك اليومية، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Organized space for work and commuting. An elegant accessory for your everyday look; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 35,
        "cat": "accessories",
        "name_ar": "محفظة جلدية نحيفة",
        "name_en": "Slim Leather Wallet",
        "price": 0.22,
        "img": "https://images.unsplash.com/photo-1627123424574-724758594e93?w=700",
        "desc_ar": "تصميم نحيف لحمل البطاقات والنقود. إكسسوار أنيق يكمل إطلالتك اليومية، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Slim design for cards and cash. An elegant accessory for your everyday look; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 36,
        "cat": "accessories",
        "name_ar": "حزام جلد رجالي",
        "name_en": "Men Leather Belt",
        "price": 0.19,
        "img": "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=700",
        "desc_ar": "حزام متين يناسب الإطلالات اليومية. إكسسوار أنيق يكمل إطلالتك اليومية، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Durable belt for everyday looks. An elegant accessory for your everyday look; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 37,
        "cat": "accessories",
        "name_ar": "وشاح حريري فاخر",
        "name_en": "Luxury Silk Scarf",
        "price": 0.31,
        "img": "https://il.chinasilkscarfsupplier.com/uploads/201915399/vintage-design-silk-satin-scarf-for-lady38565259787.jpg",
        "desc_ar": "وشاح خفيف بلمسة راقية. إكسسوار أنيق يكمل إطلالتك اليومية، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "A lightweight scarf with a refined finish. An elegant accessory for your everyday look; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 38,
        "cat": "accessories",
        "name_ar": "حذاء رياضي كلاسيكي",
        "name_en": "Classic Sneakers",
        "price": 0.64,
        "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
        "desc_ar": "راحة يومية وتصميم سهل التنسيق. إكسسوار أنيق يكمل إطلالتك اليومية، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Everyday comfort with an easy-to-style design. An elegant accessory for your everyday look; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 39,
        "cat": "accessories",
        "name_ar": "قبعة قطنية عصرية",
        "name_en": "Modern Cotton Cap",
        "price": 0.16,
        "img": "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=700",
        "desc_ar": "قبعة خفيفة للحماية من الشمس. إكسسوار أنيق يكمل إطلالتك اليومية، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "A lightweight cap for sun protection. An elegant accessory for your everyday look; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 40,
        "cat": "accessories",
        "name_ar": "سوار ستانلس أنيق",
        "name_en": "Elegant Stainless Bracelet",
        "price": 0.26,
        "img": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700",
        "desc_ar": "إكسسوار بسيط يضيف لمسة فاخرة. إكسسوار أنيق يكمل إطلالتك اليومية، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "A simple accessory with a premium touch. An elegant accessory for your everyday look; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 41,
        "cat": "clothes",
        "name_ar": "جاكيت جلد أسود",
        "name_en": "Black Leather Jacket",
        "price": 1.25,
        "img": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700",
        "desc_ar": "جاكيت جلد طبيعي بتصميم عصري. خامة مريحة وتصميم عملي للبس اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Natural leather jacket with a modern design. Comfortable fabric and a practical everyday fit; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 42,
        "cat": "clothes",
        "name_ar": "تيشيرت قطن أبيض",
        "name_en": "White Cotton T-Shirt",
        "price": 0.24,
        "img": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700",
        "desc_ar": "تيشيرت قطني مريح للاستخدام اليومي. خامة مريحة وتصميم عملي للبس اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Comfortable cotton t-shirt for daily wear. Comfortable fabric and a practical everyday fit; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 43,
        "cat": "clothes",
        "name_ar": "بنطلون جينز أزرق",
        "name_en": "Blue Denim Jeans",
        "price": 0.48,
        "img": "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700",
        "desc_ar": "جينز عملي بقصة مريحة. خامة مريحة وتصميم عملي للبس اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Practical denim with a comfortable fit. Comfortable fabric and a practical everyday fit; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 44,
        "cat": "clothes",
        "name_ar": "قميص رجالي كلاسيكي",
        "name_en": "Classic Men Shirt",
        "price": 0.39,
        "img": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700",
        "desc_ar": "قميص أنيق للعمل والمناسبات. خامة مريحة وتصميم عملي للبس اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "An elegant shirt for work and occasions. Comfortable fabric and a practical everyday fit; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 45,
        "cat": "clothes",
        "name_ar": "فستان صيفي مشجر",
        "name_en": "Floral Summer Dress",
        "price": 0.68,
        "img": "https://img.joomcdn.net/fd6cccb2f82117151328d4ad8dcc2f97a1c17f24_original.jpeg",
        "desc_ar": "فستان خفيف وأنيق للصيف. خامة مريحة وتصميم عملي للبس اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "A light and elegant summer dress. Comfortable fabric and a practical everyday fit; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 46,
        "cat": "clothes",
        "name_ar": "هودي شتوي رمادي",
        "name_en": "Grey Winter Hoodie",
        "price": 0.52,
        "img": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700",
        "desc_ar": "هودي دافئ ومريح للأجواء الباردة. خامة مريحة وتصميم عملي للبس اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Warm and comfortable for cold weather. Comfortable fabric and a practical everyday fit; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 47,
        "cat": "clothes",
        "name_ar": "بدلة رجالية كاملة",
        "name_en": "Full Men Suit",
        "price": 2.1,
        "img": "https://i.ebayimg.com/images/g/s-YAAOSwPrtcH228/s-l1600.jpg",
        "desc_ar": "بدلة فاخرة للمناسبات الرسمية. خامة مريحة وتصميم عملي للبس اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "A premium suit for formal occasions. Comfortable fabric and a practical everyday fit; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 48,
        "cat": "clothes",
        "name_ar": "تنورة سوداء أنيقة",
        "name_en": "Elegant Black Skirt",
        "price": 0.42,
        "img": "https://i.etsystatic.com/25472123/r/il/a15875/3960308208/il_1080xN.3960308208_dcyd.jpg",
        "desc_ar": "تنورة عصرية سهلة التنسيق. خامة مريحة وتصميم عملي للبس اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "A modern skirt that is easy to style. Comfortable fabric and a practical everyday fit; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 49,
        "cat": "clothes",
        "name_ar": "طقم رياضي متكامل",
        "name_en": "Complete Sports Tracksuit",
        "price": 0.79,
        "img": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700",
        "desc_ar": "طقم مريح للتمارين والحركة. خامة مريحة وتصميم عملي للبس اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "Comfortable set for training and movement. Comfortable fabric and a practical everyday fit; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    },
    {
        "id": 50,
        "cat": "clothes",
        "name_ar": "معطف طويل بيج",
        "name_en": "Long Beige Coat",
        "price": 1.35,
        "img": "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=700",
        "desc_ar": "معطف أنيق للشتاء والمناسبات. خامة مريحة وتصميم عملي للبس اليومي، ويُطلب ويدفع داخل التطبيق بـ Pi.",
        "desc_en": "An elegant coat for winter and occasions. Comfortable fabric and a practical everyday fit; order and pay in Pi inside the app.",
        "rating": 0,
        "reviews": 0
    }
];
const PRODUCT_STORAGE_KEY = 'alrifai_products_v17';
const PERSISTENCE_DB_NAME = 'alrifai_market_persistence_v1';
const PERSISTENCE_STAMP_PREFIX = 'alrifai_persisted_at:';
const PERSISTENCE_STORE_NAME = 'key_value';
let persistenceDB = null;
let persistenceReady = false;

function safeJsonRead(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw == null ? fallback : JSON.parse(raw);
    } catch (error) {
        console.warn('Could not read local data:', key, error);
        return fallback;
    }
}
function safeTextRead(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch (error) { return fallback; }
}
function writeLocal(key, value) {
    try { localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value)); } catch (error) { console.warn('Local storage write failed:', key, error); }
}
function openPersistenceDB() {
    return new Promise(resolve => {
        if (!('indexedDB' in window)) return resolve(null);
        const request = indexedDB.open(PERSISTENCE_DB_NAME, 2);
        request.onupgradeneeded = () => {
            if (!request.result.objectStoreNames.contains(PERSISTENCE_STORE_NAME)) {
                request.result.createObjectStore(PERSISTENCE_STORE_NAME, { keyPath: 'key' });
            }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => resolve(null);
    });
}
function getPersistenceStampKey(key) { return `${PERSISTENCE_STAMP_PREFIX}${key}`; }
function readLocalStamp(key) {
    try { return Number(localStorage.getItem(getPersistenceStampKey(key)) || 0) || 0; } catch (error) { return 0; }
}
function readIndexedRecord(key) {
    return new Promise(resolve => {
        if (!persistenceDB) return resolve(undefined);
        const request = persistenceDB.transaction(PERSISTENCE_STORE_NAME, 'readonly').objectStore(PERSISTENCE_STORE_NAME).get(key);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => resolve(undefined);
    });
}
function writePersistentValue(key, value) {
    const updatedAt = Date.now();
    writeLocal(key, value);
    try { localStorage.setItem(getPersistenceStampKey(key), String(updatedAt)); } catch (error) { console.warn('Persistence timestamp write failed:', key, error); }
    if (!persistenceDB) return;
    try {
        persistenceDB.transaction(PERSISTENCE_STORE_NAME, 'readwrite').objectStore(PERSISTENCE_STORE_NAME).put({ key, value, updatedAt });
    } catch (error) { console.warn('IndexedDB write failed:', key, error); }
}
function requestDurableStorage() {
    try {
        if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
    } catch (error) { /* optional browser capability */ }
}

let cloudSyncTimer = null;
let cloudInitialized = false;
let cloudUpdatedAt = 0;
const CLOUD_STORE_PATH = '/.netlify/functions/store';
async function cloudRequest(method = 'GET', body = null, useToken = true) {
    const headers = { 'Content-Type': 'application/json' };
    if (useToken && piAccessToken) {
        headers.Authorization = `Bearer ${piAccessToken}`;
        headers['X-Pi-Access-Token'] = piAccessToken;
    }
    const options = { method, headers };
    if (body) options.body = JSON.stringify(body);
    const response = await fetch(CLOUD_STORE_PATH, options);
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(`Store ${response.status}: ${result.error || 'unknown error'}`);
    return result;
}
// Public catalogue load: visitors see the admin's saved products and
// support info without signing in. Server wins whenever it is
// initialized (including an intentionally empty product list); the
// local cache/defaults are only a fallback before first admin save.
async function loadPublicCloudState() {
    try {
        const snapshot = await cloudRequest('GET', null, false);
        if (!snapshot || !snapshot.initialized) return false;
        cloudInitialized = true;
        cloudUpdatedAt = Number(snapshot.updatedAt || 0);
        if (Array.isArray(snapshot.products)) {
            PRODUCTS = normalizeProductsStock(snapshot.products);
            writePersistentValue(PRODUCT_STORAGE_KEY, PRODUCTS);
        }
        if (snapshot.supportSettings) {
            supportSettings = { ...supportSettings, ...snapshot.supportSettings };
            writePersistentValue('alrifai_support_settings', supportSettings);
        }
        if (snapshot.shopSettings) {
            shopSettings = normalizeShopSettings(snapshot.shopSettings);
            writePersistentValue('alrifai_shop_settings', shopSettings);
        }
        return true;
    } catch (error) {
        console.warn('Public store load unavailable:', error);
        return false;
    }
}
async function hydrateCloudState() {
    if (!piAccessToken) return;
    try {
        const snapshot = await cloudRequest('GET');
        if (!snapshot) return;
        // First run: server has never been initialized, so push the
        // admin's local catalogue/settings up instead of overwriting them.
        if (snapshot.isAdmin && !snapshot.initialized) {
            const migrated = await syncAdminStateToCloud(false);
            window.__alrifaiCloudStatus = { ok: migrated, at: Date.now(), error: migrated ? null : 'Initial migration was not confirmed' };
            if (!migrated) console.warn('Initial local-to-server migration was not confirmed');
            return;
        }
        cloudInitialized = snapshot.initialized === true;
        cloudUpdatedAt = Number(snapshot.updatedAt || 0);
        if (snapshot.initialized && Array.isArray(snapshot.products)) {
            PRODUCTS = normalizeProductsStock(snapshot.products);
            writePersistentValue(PRODUCT_STORAGE_KEY, PRODUCTS);
        }
        if (snapshot.initialized && snapshot.supportSettings) {
            supportSettings = { ...supportSettings, ...snapshot.supportSettings };
            writePersistentValue('alrifai_support_settings', supportSettings);
        }
        if (snapshot.initialized && snapshot.shopSettings) {
            shopSettings = normalizeShopSettings(snapshot.shopSettings);
            writePersistentValue('alrifai_shop_settings', shopSettings);
        }
        if (snapshot.isAdmin) {
            if (snapshot.initialized && Array.isArray(snapshot.orders)) orders = snapshot.orders;
            if (snapshot.initialized && Array.isArray(snapshot.archive)) archive = snapshot.archive;
            if (snapshot.initialized && snapshot.adminPin) adminPIN = String(snapshot.adminPin);
            persistOrdersLocalOnly();
            writePersistentValue('alrifai_admin_pin', adminPIN);
        } else {
            // Server returns only this customer's orders. Keep any local
            // orders of theirs not yet on the server; drop other users'.
            const username = String(user?.username || '').toLowerCase();
            const remoteOrders = Array.isArray(snapshot.orders) ? snapshot.orders : [];
            const remoteArchive = Array.isArray(snapshot.archive) ? snapshot.archive : [];
            const remoteKeys = new Set([...remoteOrders, ...remoteArchive].map(getOrderNotificationKey));
            const localOwn = list => list.filter(o =>
                String(o.customerUsername || '').toLowerCase() === username &&
                !remoteKeys.has(getOrderNotificationKey(o)));
            orders = [...localOwn(orders), ...remoteOrders];
            archive = [...localOwn(archive), ...remoteArchive];
            persistOrdersLocalOnly();
        }
        normalizeOrderNumbers();
    } catch (error) {
        console.warn('Cloud state restore unavailable:', error);
    }
}
function persistOrdersLocalOnly() {
    writePersistentValue('alrifai_orders', orders);
    writePersistentValue('alrifai_archive', archive);
}
async function syncAdminStateToCloud(showResult = false) {
    const adminSessionIsValid = adminServerVerified || isAuthorizedAdminUser();
    if (!adminSessionIsValid || !piAccessToken) {
        if (showResult) showToast(currentLang === 'ar' ? 'يجب تسجيل الدخول بحساب Pi قبل الحفظ' : 'Sign in with Pi before saving');
        return false;
    }
    try {
        const result = await cloudRequest('POST', {
            action: 'admin-state',
            baseUpdatedAt: cloudUpdatedAt,
            state: { products: PRODUCTS, orders, archive, adminPin: adminPIN, supportSettings, shopSettings }
        });
        const ok = result?.ok === true;
        if (ok) {
            cloudInitialized = true;
            cloudUpdatedAt = Number(result.updatedAt || cloudUpdatedAt);
            // Server may have merged in newer customer orders.
            if (Array.isArray(result.orders)) orders = result.orders;
            if (Array.isArray(result.archive)) archive = result.archive;
            persistOrdersLocalOnly();
            writePersistentValue(PRODUCT_STORAGE_KEY, PRODUCTS);
            writePersistentValue('alrifai_admin_pin', adminPIN);
            writePersistentValue('alrifai_support_settings', supportSettings);
            writePersistentValue('alrifai_shop_settings', shopSettings);
        }
        window.__alrifaiCloudStatus = { ok, at: Date.now(), error: null };
        if (showResult) showToast(ok ? (currentLang === 'ar' ? 'تم الحفظ على الخادم' : 'Saved to server') : (currentLang === 'ar' ? 'لم يؤكد الخادم الحفظ' : 'Server did not confirm the save'));
        return ok;
    } catch (error) {
        window.__alrifaiCloudStatus = { ok: false, at: Date.now(), error: String(error.message || error) };
        console.error('Admin cloud save failed:', error);
        if (showResult) showToast(currentLang === 'ar' ? 'فشل الحفظ على الخادم؛ لم يتم تأكيد التعديل' : 'Server save failed; the change was not confirmed');
        return false;
    }
}
function queueAdminCloudSync() {
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(() => { syncAdminStateToCloud(false); }, 0);
}
async function syncOrderToCloud(order) {
    if (!piAccessToken || !order) return false;
    try {
        const result = await cloudRequest('POST', { action: 'order', order });
        if (result?.updatedAt) cloudUpdatedAt = Number(result.updatedAt);
        return result?.ok === true;
    } catch (error) {
        console.warn('Order cloud save unavailable:', error);
        return false;
    }
}
async function hydratePersistentState() {
    persistenceDB = await openPersistenceDB();
    const keys = [PRODUCT_STORAGE_KEY, 'alrifai_profile', 'alrifai_orders', 'alrifai_archive', 'alrifai_admin_pin', 'alrifai_next_order_number_v1', 'alrifai_support_settings', 'alrifai_shop_settings', 'alrifai_lang', 'alrifai_country'];
    const values = {};
    const localKeys = new Set();
    try {
        keys.forEach(key => { if (localStorage.getItem(key) !== null) localKeys.add(key); });
    } catch (error) { console.warn('Could not inspect local data:', error); }
    const indexedRecords = {};
    for (const key of keys) indexedRecords[key] = await readIndexedRecord(key);
    const localFallbacks = {
        [PRODUCT_STORAGE_KEY]: safeJsonRead(PRODUCT_STORAGE_KEY, null),
        alrifai_profile: safeJsonRead('alrifai_profile', null),
        alrifai_orders: safeJsonRead('alrifai_orders', []),
        alrifai_archive: safeJsonRead('alrifai_archive', []),
        alrifai_admin_pin: safeTextRead('alrifai_admin_pin', '1234'),
        alrifai_next_order_number_v1: safeTextRead('alrifai_next_order_number_v1', '1'),
        alrifai_support_settings: safeJsonRead('alrifai_support_settings', { email: 'Alrifaiweb3@gmail.com', phone: '' }),
        alrifai_shop_settings: safeJsonRead('alrifai_shop_settings', null),
        alrifai_lang: safeTextRead('alrifai_lang', 'ar'),
        alrifai_country: safeTextRead('alrifai_country', 'egypt')
    };
    for (const key of keys) {
        const record = indexedRecords[key];
        const localValue = localKeys.has(key) ? localFallbacks[key] : undefined;
        const localStamp = localKeys.has(key) ? readLocalStamp(key) : 0;
        const indexedStamp = Number(record?.updatedAt || 0);
        if (localKeys.has(key) && record?.value !== undefined && indexedStamp > localStamp) {
            values[key] = record.value;
            writeLocal(key, values[key]);
            try { localStorage.setItem(getPersistenceStampKey(key), String(indexedStamp)); } catch (error) {}
        } else if (localKeys.has(key)) {
            values[key] = localValue;
            if (record?.value === undefined || JSON.stringify(record.value) !== JSON.stringify(values[key])) writePersistentValue(key, values[key]);
        } else if (record?.value !== undefined) {
            values[key] = record.value;
            writeLocal(key, values[key]);
            try { localStorage.setItem(getPersistenceStampKey(key), String(indexedStamp || Date.now())); } catch (error) {}
        } else if (localFallbacks[key] !== null && localFallbacks[key] !== undefined) {
            values[key] = localFallbacks[key];
            writePersistentValue(key, values[key]);
        }
    }
    requestDurableStorage();
    if (values[PRODUCT_STORAGE_KEY]) PRODUCTS = normalizeProductsStock(values[PRODUCT_STORAGE_KEY]);
    // A cached profile is only display data, not a valid Pi session. Require
    // an explicit Pi login after every fresh launch so browsing stays public.
    user = null;
    if (Array.isArray(values.alrifai_orders)) orders = values.alrifai_orders;
    if (Array.isArray(values.alrifai_archive)) archive = values.alrifai_archive;
    if (values.alrifai_admin_pin !== undefined) adminPIN = String(values.alrifai_admin_pin);
    if (values.alrifai_lang) currentLang = values.alrifai_lang;
    if (values.alrifai_country) currentCountry = values.alrifai_country;
    if (values.alrifai_support_settings) supportSettings = { ...supportSettings, ...values.alrifai_support_settings };
    if (values.alrifai_shop_settings) shopSettings = normalizeShopSettings(values.alrifai_shop_settings);
    persistenceReady = true;
    normalizeOrderNumbers();
}

let PRODUCTS = normalizeProductsStock(safeJsonRead(PRODUCT_STORAGE_KEY, null) || DEFAULT_PRODUCTS);
let cart = [];
let user = safeJsonRead('alrifai_profile', null);
let piAccessToken = '';
let adminServerVerified = false;
let currentTab = 'home';
let currentLang = safeTextRead('alrifai_lang', 'ar');
let currentCountry = safeTextRead('alrifai_country', 'egypt');
let orders = safeJsonRead('alrifai_orders', []);
let archive = safeJsonRead('alrifai_archive', []);
let adminPIN = safeTextRead('alrifai_admin_pin', '1234');
let supportSettings = safeJsonRead('alrifai_support_settings', { email: 'Alrifaiweb3@gmail.com', phone: '' });
let shopSettings = normalizeShopSettings(safeJsonRead('alrifai_shop_settings', null));
let isAdminAuthenticated = false;
const ADMIN_PI_USERNAME = 'Ahmedzah71';
const ORDER_NUMBER_STORAGE_KEY = 'alrifai_next_order_number_v1';
const ORDER_MONITOR_INTERVAL_MS = 30000;
let orderMonitorTimer = null;
let notificationHideTimer = null;
let lastNotifiedOrder = null;
let notificationAudioContext = null;
let notificationAudioEnabled = false;
const seenOrderKeys = new Set();

function isAuthorizedAdminUser(candidate = user) {
    const username = String(candidate?.username || '').trim().toLowerCase();
    return Boolean(candidate && !candidate.local && username === ADMIN_PI_USERNAME.toLowerCase());
}

function getOrderNotificationKey(order) {
    return String(order?.paymentId || order?.orderNumber || order?.id || order?.timestamp || '').trim();
}

function getOrderItemCount(order) {
    return getOrderItems(order).reduce((total, item) => total + Number(item.quantity || 0), 0);
}

function getOrderNotificationDetails(order) {
    const orderNumber = formatOrderNumber(order) || '—';
    const customer = order?.shipping?.name || (currentLang === 'ar' ? 'عميل' : 'Customer');
    const itemCount = getOrderItemCount(order);
    const amount = Number(order?.amount || 0).toFixed(2);
    if (currentLang === 'ar') {
        return `طلب رقم ${orderNumber} من ${customer} • ${itemCount} ${itemCount === 1 ? 'منتج' : 'منتجات'} • π ${amount}`;
    }
    return `Order #${orderNumber} from ${customer} • ${itemCount} ${itemCount === 1 ? 'item' : 'items'} • π ${amount}`;
}

function getNotificationAudioContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!notificationAudioContext) notificationAudioContext = new AudioContextClass();
    return notificationAudioContext;
}

function primeNotificationAudio(showStatus = false) {
    try {
        const context = getNotificationAudioContext();
        const fallbackStarted = false;
        if (!context) {
            if (showStatus && !fallbackStarted) showToast(currentLang === 'ar' ? 'هذا المتصفح لا يدعم التنبيه الصوتي' : 'This browser does not support audio alerts');
            return;
        }
        const resumePromise = context.state === 'suspended' ? context.resume() : Promise.resolve();
        resumePromise.then(() => {
            notificationAudioEnabled = context.state === 'running';
            updateLiveMonitoringControl();
            if (!showStatus) return;
            if (notificationAudioEnabled || fallbackStarted) {
                notificationAudioEnabled = true;
                updateLiveMonitoringControl();
                showToast(currentLang === 'ar' ? 'تم تفعيل التنبيه الصوتي' : 'Audio alerts enabled');
            } else {
                showToast(currentLang === 'ar' ? 'اضغط على الصفحة لتفعيل التنبيه الصوتي' : 'Tap the page to enable audio alerts');
            }
        }).catch(() => {
            notificationAudioEnabled = false;
            if (showStatus) showToast(currentLang === 'ar' ? 'اضغط على زر المراقبة مرة أخرى لتفعيل الصوت' : 'Press Live Monitoring again to enable sound');
        });
    } catch (error) {
        notificationAudioEnabled = false;
        console.warn('Notification audio is unavailable:', error);
        if (showStatus) showToast(currentLang === 'ar' ? 'تعذر تفعيل التنبيه الصوتي' : 'Could not enable audio alerts');
    }
}

function playNewOrderAlert() {
    try {
        const context = getNotificationAudioContext();
        if (!context) return;
        const play = () => {
            const now = context.currentTime;
            const master = context.createGain();
            master.gain.setValueAtTime(0.0001, now);
            master.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
            master.gain.exponentialRampToValueAtTime(0.0001, now + 1.05);
            master.connect(context.destination);
            [880, 1174.66, 1567.98].forEach((frequency, index) => {
                const oscillator = context.createOscillator();
                oscillator.type = 'sine';
                oscillator.frequency.setValueAtTime(frequency, now + index * 0.12);
                oscillator.connect(master);
                oscillator.start(now + index * 0.12);
                oscillator.stop(now + 0.33 + index * 0.12);
            });
        };
        if (context.state !== 'running') {
            notificationAudioEnabled = false;
            return;
        }
        notificationAudioEnabled = true;
        play();
    } catch (error) {
        console.warn('Could not play the new-order alert:', error);
    }
}

function requestNotificationPermission() {
    if (!('Notification' in window) || Notification.permission !== 'default') return;
    try { Notification.requestPermission().catch(() => {}); } catch (error) { /* Browser denied permission API */ }
}

function showBrowserOrderNotification(order) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    try {
        const browserNotification = new Notification(TRANSLATIONS[currentLang].newOrderReceived, {
            body: getOrderNotificationDetails(order),
            tag: `alrifai-order-${getOrderNotificationKey(order)}`,
            renotify: true
        });
        browserNotification.onclick = () => {
            window.focus();
            openOrderFromNotification();
            browserNotification.close();
        };
    } catch (error) {
        console.warn('Browser notification is unavailable:', error);
    }
}

function showNewOrderNotification(order) {
    if (!order || !isAuthorizedAdminUser() || !isAdminAuthenticated) return;
    const notification = document.getElementById('newOrderNotification');
    const text = document.getElementById('newOrderNotificationText');
    if (!notification || !text) return;
    lastNotifiedOrder = order;
    text.textContent = getOrderNotificationDetails(order);
    notification.classList.remove('hidden', 'is-closing');
    void notification.offsetWidth;
    notification.classList.add('is-visible');
    clearTimeout(notificationHideTimer);
    notificationHideTimer = setTimeout(closeNewOrderNotification, 12000);
    playNewOrderAlert();
    showBrowserOrderNotification(order);
}

function closeNewOrderNotification() {
    const notification = document.getElementById('newOrderNotification');
    clearTimeout(notificationHideTimer);
    if (!notification) return;
    notification.classList.add('is-closing');
    setTimeout(() => {
        notification.classList.add('hidden');
        notification.classList.remove('is-closing', 'is-visible');
    }, 250);
}

function openOrderFromNotification() {
    const order = lastNotifiedOrder;
    closeNewOrderNotification();
    if (!isAuthorizedAdminUser() || !isAdminAuthenticated) return;
    const dashboard = document.getElementById('adminDashboard');
    if (dashboard) dashboard.classList.remove('hidden');
    switchAdminTab('orders');
    if (order) {
        setTimeout(() => document.getElementById(`admin-order-${formatOrderNumber(order)}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
    }
}

function markKnownOrders() {
    [...orders, ...archive].forEach(order => {
        const key = getOrderNotificationKey(order);
        if (key) seenOrderKeys.add(key);
    });
}

function syncOrdersFromStorage(shouldNotify = true) {
    if (!isAuthorizedAdminUser() || !isAdminAuthenticated) return;
    let storedOrders = orders;
    let storedArchive = archive;
    try {
        const parsedOrders = JSON.parse(localStorage.getItem('alrifai_orders') || '[]');
        const parsedArchive = JSON.parse(localStorage.getItem('alrifai_archive') || '[]');
        if (Array.isArray(parsedOrders)) storedOrders = parsedOrders;
        if (Array.isArray(parsedArchive)) storedArchive = parsedArchive;
    } catch (error) {
        console.warn('Could not read stored orders:', error);
        return;
    }
    const incoming = storedOrders.filter(order => {
        const key = getOrderNotificationKey(order);
        return key && !seenOrderKeys.has(key);
    });
    orders = storedOrders;
    archive = storedArchive;
    markKnownOrders();
    updateAdminCounts();
    if (shouldNotify && incoming.length) {
        const newestOrder = [...incoming].sort((a, b) => Number(b.timestamp || 0) - Number(a.timestamp || 0))[0];
        showNewOrderNotification(newestOrder);
        if (incoming.length > 1) showToast(currentLang === 'ar' ? `وصل ${incoming.length} طلبات جديدة` : `${incoming.length} new orders received`);
    }
}

function notifyForNewOrder(order) {
    const key = getOrderNotificationKey(order);
    if (!key || seenOrderKeys.has(key)) return;
    seenOrderKeys.add(key);
    showNewOrderNotification(order);
}

function updateLiveMonitoringControl() {
    const button = document.getElementById('liveMonitorToggle');
    if (!button) return;
    const isLive = Boolean(orderMonitorTimer);
    button.classList.toggle('is-live', isLive);
    button.setAttribute('aria-pressed', String(isLive));
    const label = button.querySelector('[data-live-monitor-label]');
    if (label) label.textContent = isLive ? TRANSLATIONS[currentLang].liveMonitoring : TRANSLATIONS[currentLang].liveMonitoringPaused;
    const soundButton = document.getElementById('enableSoundButton');
    if (soundButton) {
        soundButton.classList.toggle('is-enabled', notificationAudioEnabled);
        soundButton.setAttribute('aria-pressed', String(notificationAudioEnabled));
        const soundLabel = soundButton.querySelector('[data-sound-label]');
        if (soundLabel) soundLabel.textContent = notificationAudioEnabled ? TRANSLATIONS[currentLang].soundEnabled : TRANSLATIONS[currentLang].enableSound;
    }
}

function startOrderMonitoring() {
    if (!isAuthorizedAdminUser() || !isAdminAuthenticated) return;
    stopOrderMonitoring();
    markKnownOrders();
    syncOrdersFromStorage(false);
    orderMonitorTimer = window.setInterval(() => { syncOrdersFromStorage(true); pollCloudOrders(); }, ORDER_MONITOR_INTERVAL_MS);
    window.addEventListener('storage', handleOrderStorageEvent);
    updateLiveMonitoringControl();
}

function stopOrderMonitoring() {
    if (orderMonitorTimer) window.clearInterval(orderMonitorTimer);
    orderMonitorTimer = null;
    window.removeEventListener('storage', handleOrderStorageEvent);
    updateLiveMonitoringControl();
}

function handleOrderStorageEvent(event) {
    if (event.key === 'alrifai_orders' || event.key === 'alrifai_archive') syncOrdersFromStorage(true);
}

async function pollCloudOrders() {
    if (!isAuthorizedAdminUser() || !isAdminAuthenticated || !piAccessToken) return;
    const knownBefore = new Set([...orders, ...archive].map(getOrderNotificationKey));
    await hydrateCloudState();
    const incoming = orders.filter(order => {
        const key = getOrderNotificationKey(order);
        return key && !knownBefore.has(key) && !seenOrderKeys.has(key);
    });
    markKnownOrders();
    updateAdminCounts();
    if (incoming.length) {
        const newest = [...incoming].sort((a, b) => Number(b.timestamp || 0) - Number(a.timestamp || 0))[0];
        showNewOrderNotification(newest);
        if (document.getElementById('liveMonitorToggle')) switchAdminTab('orders');
    }
}

function enableNotificationSound() {
    if (!isAuthorizedAdminUser() || !isAdminAuthenticated) return;
    primeNotificationAudio(true);
}

function toggleOrderMonitoring() {
    if (!isAuthorizedAdminUser() || !isAdminAuthenticated) return;
    if (orderMonitorTimer) stopOrderMonitoring();
    else {
        primeNotificationAudio(true);
        startOrderMonitoring();
    }
    updateLiveMonitoringControl();
}

function persistOrders() {
    // Local cache only. Server sync is explicit at each call site so a
    // customer checkout or a startup renumber never fires an admin save.
    persistOrdersLocalOnly();
}

function normalizeOrderNumbers() {
    const all = [...orders, ...archive];
    let highest = 0;
    let changed = false;
    all.forEach(order => {
        const numeric = Number(order.orderNumber || order.id);
        if (Number.isInteger(numeric) && numeric > 0) {
            order.orderNumber = String(numeric);
            order.id = order.orderNumber;
            highest = Math.max(highest, numeric);
        }
    });
    let next = Math.max(1, highest + 1);
    all.forEach(order => {
        if (!/^\d+$/.test(String(order.orderNumber || ''))) {
            order.paymentId = order.paymentId || order.id;
            order.orderNumber = String(next++);
            order.id = order.orderNumber;
            changed = true;
        }
    });
    const storedNext = Number(localStorage.getItem(ORDER_NUMBER_STORAGE_KEY));
    const legacyHighCounter = Number.isInteger(storedNext) && storedNext >= 1000 && highest < 1000;
    const safeNext = legacyHighCounter ? Math.max(1, next) : Math.max(1, next, Number.isInteger(storedNext) ? storedNext : 1);
    if (Number(localStorage.getItem(ORDER_NUMBER_STORAGE_KEY)) !== safeNext) {
        writePersistentValue(ORDER_NUMBER_STORAGE_KEY, String(safeNext));
        changed = true;
    }
    if (changed) persistOrders();
}

function getNextOrderNumber() {
    normalizeOrderNumbers();
    const storedNext = Number(localStorage.getItem(ORDER_NUMBER_STORAGE_KEY));
    const allNumbers = [...orders, ...archive].map(order => Number(order.orderNumber)).filter(Number.isInteger);
    const next = Math.max(1, Number.isInteger(storedNext) ? storedNext : 1, ...(allNumbers.length ? [Math.max(...allNumbers) + 1] : []));
    writePersistentValue(ORDER_NUMBER_STORAGE_KEY, String(next + 1));
    return String(next);
}

function formatOrderNumber(order) {
    return String(order.orderNumber || order.id || '');
}

function getOrderItems(order) {
    const rawItems = Array.isArray(order && order.items) ? order.items : [];
    const grouped = new Map();
    rawItems.forEach(rawItem => {
        const item = rawItem && typeof rawItem === 'object'
            ? rawItem
            : PRODUCTS.find(product => String(product.id) === String(rawItem));
        if (!item) return;
        const key = String(item.id || item.name_en || item.name_ar);
        const existing = grouped.get(key);
        const qty = Math.max(1, Number(rawItem.quantity || 1) || 1);
        if (existing) existing.quantity += qty;
        else grouped.set(key, { ...item, quantity: qty });
    });
    return Array.from(grouped.values());
}

normalizeOrderNumbers();

// ============================================================
// Core UI & Navigation
// ============================================================

function updateUI() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.body.style.direction = currentLang === 'ar' ? 'rtl' : 'ltr';
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (TRANSLATIONS[currentLang][key]) el.innerHTML = TRANSLATIONS[currentLang][key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (TRANSLATIONS[currentLang][key]) el.placeholder = TRANSLATIONS[currentLang][key];
    });

    document.getElementById('headerLang').innerText = currentLang.toUpperCase();
    
    renderCurrentView();
    populateCheckoutCountries();
    updateCartUI();
    updateLiveMonitoringControl();
}

function showTab(tab) {
    if (tab === 'cart') { openSheet('cartSheet'); return; }
    currentTab = tab;
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    const navItem = document.getElementById(`nav-${tab}`);
    if (navItem) navItem.classList.add('active');
    updateUI();
}

function renderCurrentView() {
    const main = document.getElementById('mainContent');
    if (currentTab === 'home') {
        main.innerHTML = `
            <div id="homeView">
                <section class="hero-section">
                    <h2>${currentLang === 'ar' ? 'منتجات مميزة لكل منزل' : 'Premium essentials for every home'}</h2>
                    <p>${TRANSLATIONS[currentLang].about}</p>
                    <div style="display:flex;gap:10px;flex-wrap:wrap;">
                    <button class="btn-shop-now" onclick="showTab('categories')">${currentLang === 'ar' ? 'تسوّق الآن ←' : 'Shop Now →'}</button>
                    ${user ? `<button class="btn-home-login" onclick="showTab('account')">${currentLang === 'ar' ? 'حسابي' : 'My account'}: ${esc(user.username || '')}</button>` : `<button class="btn-home-login" onclick="authenticate()">${TRANSLATIONS[currentLang].login} π</button>`}
                    </div>
                </section>
                ${shopSettings.deliveryCountry ? `<div style="margin:12px 16px;padding:10px 14px;background:var(--brand-primary);color:#fff;border-radius:12px;font-size:14px;font-weight:700;text-align:center;">${currentLang === 'ar' ? `التوصيل داخل ${countryName(shopSettings.deliveryCountry)} فقط` : `Delivery within ${countryName(shopSettings.deliveryCountry)} only`}</div>` : ''}
                <div style="margin:12px 16px;padding:10px 14px;border:1px dashed var(--brand-primary);border-radius:12px;font-size:13px;line-height:1.7;text-align:center;">${currentLang === 'ar' ? 'نسخة تجريبية على Pi Testnet: المنتجات والأسعار للعرض والاختبار، والدفع بـ Test-Pi بدون قيمة حقيقية ولا يتم شحن أي منتج.' : 'Pi Testnet demo: products and prices are for display and testing, payment is in Test-Pi with no real value, and no product is shipped.'}</div>
                
                <h4 class="section-title">${TRANSLATIONS[currentLang].topRated}</h4>
                <div class="view-header">
                    <h3>${TRANSLATIONS[currentLang].featuredProducts}</h3>
                    <a href="#" class="view-more" onclick="showTab('categories'); return false;">${TRANSLATIONS[currentLang].viewAll}</a>
                </div>
                <div class="products-grid" id="featuredProducts"></div>

                <h4 class="section-title">${TRANSLATIONS[currentLang].shopByCategory}</h4>
                <div class="category-grid" id="homeCategories"></div>
            </div>
        `;
        renderFeatured();
        renderHomeCategories();
    } else if (currentTab === 'categories') renderCategories();
    else if (currentTab === 'search') renderSearch();
    else if (currentTab === 'account') renderAccount();
    else if (currentTab === 'orders') renderOrders();
    else if (currentTab === 'more') renderMoreView();
}

function renderFeatured() {
    const container = document.getElementById('featuredProducts');
    const featured = ['perfumes','electronics','phones','accessories','clothes'].map(c => PRODUCTS.find(p => p.cat === c)).filter(Boolean);
    if (container) container.innerHTML = featured.map(p => renderProductCard(p)).join('');
}

function getCategories() {
    return [
        { id: 'perfumes', name: TRANSLATIONS[currentLang].perfumes, icon: '✦' },
        { id: 'electronics', name: TRANSLATIONS[currentLang].electronics, icon: '▣' },
        { id: 'phones', name: TRANSLATIONS[currentLang].phones, icon: '▯' },
        { id: 'accessories', name: TRANSLATIONS[currentLang].accessories, icon: '◈' },
        { id: 'clothes', name: TRANSLATIONS[currentLang].clothes, icon: '◇' }
    ];
}

function renderHomeCategories() {
    const container = document.getElementById('homeCategories');
    const cats = getCategories();
    if (container) container.innerHTML = cats.map((c, index) => `
        <div class="category-card" onclick="renderCategoryProducts('${c.id}')">
            <span class="cat-num">${String(index + 1).padStart(2, '0')}</span>
            <span class="cat-name">${c.name}</span>
        </div>
    `).join('');
}

function renderCategories() {
    const main = document.getElementById('mainContent');
    const cats = getCategories();
    main.innerHTML = `
        <div class="section-title">${cats.length} ${currentLang === 'ar' ? 'أقسام' : 'Categories'}</div>
        <h2 style="margin: 0 0 20px; font-weight: 800;">${TRANSLATIONS[currentLang].categories}</h2>
        <div style="background: white; border-radius: 20px; overflow: hidden; box-shadow: var(--shadow);">
            ${cats.map((c, index) => `
                <div class="more-item" style="box-shadow: none; border-bottom: 1px solid #F2F2F7; border-radius: 0; margin: 0;" onclick="renderCategoryProducts('${c.id}')">
                    <div class="more-item-left"><span style="font-size: 20px; color: var(--brand-primary);">${c.icon}</span> <span>${String(index + 1).padStart(2, '0')} &nbsp; ${c.name}</span></div>
                    <div class="more-item-right">›</div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderCategoryProducts(catId) {
    const main = document.getElementById('mainContent');
    const category = getCategories().find(c => c.id === catId);
    const filtered = PRODUCTS.filter(p => p.cat === catId);
    main.innerHTML = `
        <div style="display: flex; align-items: center; gap: 15px; margin: 20px 0">
            <button onclick="showTab('categories')" style="background: none; border: 0; font-size: 24px; cursor: pointer; color: var(--brand-primary)">←</button>
            <h2 style="margin: 0; font-weight: 800;">${esc(category ? category.name : catId)}</h2>
        </div>
        <p style="margin-bottom: 20px; color: #888;">${filtered.length} ${currentLang === 'ar' ? 'منتجات' : 'products'}</p>
        <div style="display: flex; flex-direction: column; gap: 15px;">
            ${filtered.map(p => `
                <div class="admin-product-card" onclick="showProductDetails('${jsArg(p.id)}')">
                    <img src="${esc(p.img)}" class="admin-p-img" loading="lazy" onerror="this.onerror=null;this.src='img/products/${Number(p.id)||1}.svg'" alt="${esc(currentLang === 'ar' ? p.name_ar : p.name_en)}">
                    <div class="admin-p-info">
                        <h4>${esc(currentLang === 'ar' ? p.name_ar : p.name_en)}</h4>
                        <p>π ${Number(p.price).toFixed(2)}${productStock(p) <= 0 ? ` • <span style="color:var(--danger);font-weight:800;">${TRANSLATIONS[currentLang].outOfStock}</span>` : ''}</p>
                        <small style="color:#888;">${esc(currentLang === 'ar' ? p.desc_ar : p.desc_en)}</small>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderProductCard(p) {
    const name = currentLang === 'ar' ? p.name_ar : p.name_en;
    return `
        <div class="product-card" onclick="showProductDetails('${jsArg(p.id)}')">
            <div class="p-img-box"><img src="${esc(p.img)}" alt="${esc(name)}" loading="lazy" onerror="this.onerror=null;this.src='img/products/${Number(p.id)||1}.svg'"></div>
            <h4 class="p-name">${esc(name)}</h4>
            <div class="p-price">π ${Number(p.price).toFixed(2)}</div>
            ${productStock(p) <= 0 ? `<div style="color:var(--danger);font-weight:800;font-size:13px;">${TRANSLATIONS[currentLang].outOfStock}</div>` : ''}
        </div>
    `;
}

function showProductDetails(id) {
    const p = PRODUCTS.find(x => String(x.id) === String(id));
    if (!p) return;
    const name = currentLang === 'ar' ? p.name_ar : p.name_en;
    const desc = currentLang === 'ar' ? p.desc_ar : p.desc_en;
    document.getElementById('detailTitle').innerText = name;
    document.getElementById('productDetailContent').innerHTML = `
        <img src="${esc(p.img)}" onerror="this.onerror=null;this.src='img/products/${Number(p.id)||1}.svg'" style="width:100%; border-radius:20px; margin-bottom:20px; box-shadow: var(--shadow);">
        <div style="font-size:28px; font-weight:800; color:var(--brand-primary); margin-bottom:10px;">π ${Number(p.price).toFixed(2)}</div>
        <p style="margin-bottom:30px; color:#555; line-height: 1.8;">${esc(desc)}</p>
        ${productStock(p) <= 0
            ? `<button class="btn-main" disabled style="opacity:.55;">${TRANSLATIONS[currentLang].outOfStock}</button>`
            : `<button class="btn-main" onclick="addToCart('${jsArg(p.id)}'); closeAllSheets();">${TRANSLATIONS[currentLang].addToCart}</button>`}
    `;
    openSheet('productDetailSheet');
}

// ============================================================
// Search, Account, Orders
// ============================================================

function renderSearch() {
    const main = document.getElementById('mainContent');
    main.innerHTML = `
        <h2 style="margin: 20px 0; font-weight: 800;">${TRANSLATIONS[currentLang].search}</h2>
        <div class="search-box" style="background: white; padding: 15px; border-radius: 15px; box-shadow: var(--shadow); display: flex; align-items: center; gap: 10px; margin-bottom: 20px;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="text" id="activeSearch" placeholder="${TRANSLATIONS[currentLang].searchPlaceholder}" oninput="handleSearch(this.value)" style="border: none; outline: none; flex: 1; font-size: 16px;">
        </div>
        <div id="searchResultsArea">
            <div class="search-view-empty">
                <div class="icon">🔍</div>
                <h3>Search</h3>
                <p>Search for a product to get started</p>
            </div>
        </div>
    `;
}

function handleSearch(val) {
    const q = val.toLowerCase().trim();
    const area = document.getElementById('searchResultsArea');
    if (!q) { area.innerHTML = `<div class="search-view-empty"><div class="icon">🔍</div><h3>Search</h3><p>Search for a product to get started</p></div>`; return; }
    const results = PRODUCTS.filter(p => String(p.name_ar || '').includes(q) || String(p.name_en || '').toLowerCase().includes(q) || String(p.desc_ar || '').includes(q) || String(p.desc_en || '').toLowerCase().includes(q));
    if (results.length === 0) { area.innerHTML = `<p style="text-align:center; padding:40px;">${currentLang === 'ar' ? 'لا توجد نتائج.' : 'No results found.'}</p>`; return; }
    area.innerHTML = `<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">${results.map(p => renderProductCard(p)).join('')}</div>`;
}

function renderAccount(mode = 'login') {
    const main = document.getElementById('mainContent');
    if (user) {
        main.innerHTML = `
            <div style="padding: 20px 0;">
                <div style="background: white; border-radius: 20px; padding: 30px; text-align: center; box-shadow: var(--shadow); margin-bottom: 20px;">
                    <div style="width: 80px; height: 80px; background: var(--brand-accent); color: var(--brand-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; font-size: 26px; font-weight: 800;">AR</div>
                    <h3>${esc(user.username || user.name || 'Pi Pioneer')}</h3>
                    <p style="color: #888;">${esc(user.email || 'Pi Pioneer')}</p>
                </div>
                <div class="more-item" onclick="showTab('orders')"><div class="more-item-left">🛍️ ${TRANSLATIONS[currentLang].orders}</div><div class="more-item-right">›</div></div>
                <div class="more-item" onclick="logout()"><div class="more-item-left">🚪 ${TRANSLATIONS[currentLang].logout}</div><div class="more-item-right">›</div></div>
            </div>
        `;
        return;
    }

    if (mode === 'register') {
        main.innerHTML = `
            <div style="text-align: center; padding: 50px 20px;">
                <div style="width: 90px; height: 90px; background: var(--brand-accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 22px; font-size: 32px; color: var(--brand-primary); font-weight:800;">AR</div>
                <div class="section-title" style="margin-top:0;">AL RIFAI MARKET</div>
                <h2 style="margin-bottom: 10px;">${currentLang === 'ar' ? 'إنشاء الحساب عبر Pi' : 'Create your Pi account'}</h2>
                <p style="color: #888; margin-bottom: 28px;">${currentLang === 'ar' ? 'يستخدم التطبيق مصادقة Pi الرسمية فقط لحماية حسابك وطلباتك.' : 'This app uses Pi authentication only to protect your account and orders.'}</p>
                <button class="btn-main" onclick="authenticate()" style="margin-bottom:15px;">${TRANSLATIONS[currentLang].login} π</button>
                <button class="btn-text" onclick="renderAccount('login')">${currentLang === 'ar' ? 'رجوع' : 'Back'}</button>
            </div>
        `;
        return;
    }
    main.innerHTML = `
        <div style="text-align: center; padding: 50px 20px;">
            <div style="width: 100px; height: 100px; background: var(--brand-accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 25px; font-size: 40px; color: var(--brand-primary);">👤</div>
            <div class="section-title" style="margin-top:0;">AL RIFAI MARKET</div>
            <h2 style="margin-bottom: 10px;">${currentLang === 'ar' ? 'تسجيل الدخول' : 'Sign In'}</h2>
            <p style="color: #888; margin-bottom: 32px;">${currentLang === 'ar' ? 'ادخل إلى حسابك وتابع طلباتك' : 'Access your account and track your orders'}</p>
            <button class="btn-main" onclick="authenticate()" style="margin-bottom: 15px;">${TRANSLATIONS[currentLang].login} π</button>
            <p style="margin: 10px 0 20px; color:#888; font-size:13px;">${currentLang === 'ar' ? 'تسجيل آمن عبر متصفح Pi' : 'Sign in securely through Pi Browser'}</p>
            <button class="btn-text" style="font-size: 16px; text-decoration: underline;" onclick="renderAccount('register')">${TRANSLATIONS[currentLang].register}</button>
        </div>
    `;
}

function renderOrders() {
    const main = document.getElementById('mainContent');
    const visible = list => list.filter(o => !o.hiddenForCustomer && (isAuthorizedAdminUser() || String(o.customerUsername || '').toLowerCase() === String(user?.username || '').toLowerCase()));
    const allOrders = [...visible(orders).map(o => ({ ...o, __archived: false })), ...visible(archive).map(o => ({ ...o, __archived: true }))];
    main.innerHTML = `
        <div class="section-title">${TRANSLATIONS[currentLang].orders}</div>
        <h2 style="margin:0 0 20px; font-weight:800;">${TRANSLATIONS[currentLang].orders}</h2>
        ${allOrders.length ? allOrders.map(o => renderAdminOrderCard(o, Boolean(o.__archived), true)).join('') : `<div class="search-view-empty"><div class="icon">🛍️</div><h3>${TRANSLATIONS[currentLang].noOrders}</h3></div>`}
    `;
}

function renderMoreView() {
    const main = document.getElementById('mainContent');
    const adminLink = isAuthorizedAdminUser() ? `<div class="more-item" onclick="openAdminPin()"><div class="more-item-left">👤 ${TRANSLATIONS[currentLang].adminDashboard}</div><div class="more-item-right">›</div></div>` : '';
    main.innerHTML = `
        <h2 style="margin: 20px 0; font-weight: 800;">${TRANSLATIONS[currentLang].more}</h2>
        <div class="more-item" onclick="toggleLang()"><div class="more-item-left">🌐 ${TRANSLATIONS[currentLang].language}</div><div class="more-item-right">${currentLang.toUpperCase()} ›</div></div>
        <div class="more-item" onclick="openCountrySheet()"><div class="more-item-left">📍 ${TRANSLATIONS[currentLang].country}</div><div class="more-item-right">${TRANSLATIONS[currentLang][currentCountry]} ›</div></div>
        <div class="more-item" onclick="openInfoModal('privacy')"><div class="more-item-left">🛡️ ${TRANSLATIONS[currentLang].privacy}</div><div class="more-item-right">›</div></div>
        <div class="more-item" onclick="openInfoModal('terms')"><div class="more-item-left">📄 ${TRANSLATIONS[currentLang].terms}</div><div class="more-item-right">›</div></div>
        <div class="more-item" onclick="openInfoModal('about')"><div class="more-item-left">🏠 ${TRANSLATIONS[currentLang].about}</div><div class="more-item-right">›</div></div>
        ${adminLink}
        
        <div style="background: linear-gradient(135deg, var(--brand-primary), var(--brand-primary-dark)); color: white; padding: 25px; border-radius: 20px; margin-top: 30px;">
            <h4>${TRANSLATIONS[currentLang].support}</h4>
            <p style="font-size: 13px; opacity: 0.8; margin-top: 10px;">${currentLang === 'ar' ? 'يسعدنا مساعدتك في أي استفسار عن الطلبات والدفع.' : 'We are happy to help with orders and Pi payments.'}</p>
            ${supportSettings.email ? `<p style="font-size:13px;margin-top:12px;">✉️ <a href="mailto:${esc(supportSettings.email)}" style="color:var(--brand-accent)">${esc(supportSettings.email)}</a></p>` : ''}
            ${supportSettings.phone ? `<p style="font-size:13px;margin-top:8px;">☎️ <a href="tel:${esc(supportSettings.phone)}" style="color:var(--brand-accent)">${esc(supportSettings.phone)}</a></p>` : ''}
            <p style="font-size: 11px; margin-top: 20px; color: var(--brand-accent);">Pi Network • Al Rifai Market</p>
        </div>
    `;
}

function openCountrySheet() {
    openSheet('countrySheet');
    ['egypt', 'kuwait', 'uae'].forEach(c => {
        document.getElementById(`check-${c}`).innerHTML = currentCountry === c ? '✅' : '';
    });
}

function selectCountry(code) {
    currentCountry = code;
    writePersistentValue('alrifai_country', currentCountry);
    closeAllSheets();
    updateUI();
    showToast(currentLang === 'ar' ? `تم تغيير الدولة إلى ${TRANSLATIONS[currentLang][code]}` : `Country changed to ${TRANSLATIONS[currentLang][code]}`);
}

function openInfoModal(type) {
    const modal = document.getElementById('infoModal');
    const title = document.getElementById('infoModalTitle');
    const body = document.getElementById('infoModalBody');
    
    const content = {
        privacy: {
            ar: { title: 'سياسة الخصوصية', body: '<p>نحن في الرفاعي ماركت نلتزم بحماية خصوصيتك. يتم استخدام بياناتك فقط لمعالجة الطلبات وتحسين تجربتك داخل التطبيق عبر شبكة Pi Network.</p><p>لا نقوم بمشاركة بياناتك مع أي طرف ثالث، وتتم جميع المعاملات المالية بشكل آمن عبر SDK الخاص بـ Pi.</p>' },
            en: { title: 'Privacy Policy', body: '<p>At Al Rifai Market, we are committed to protecting your privacy. Your data is used solely to process orders and enhance your experience within the app via the Pi Network.</p><p>We do not share your data with third parties, and all financial transactions are handled securely through the Pi SDK.</p>' }
        },
        terms: {
            ar: { title: 'شروط الاستخدام', body: '<p>باستخدامك لهذا التطبيق، فإنك توافق على الالتزام بشروطنا. جميع المنتجات يتم شراؤها باستخدام عملة Pi فقط.</p><p>يجب التأكد من صحة بيانات التوصيل لضمان وصول المنتج إليك في الوقت المحدد.</p>' },
            en: { title: 'Terms of Use', body: '<p>By using this app, you agree to comply with our terms. All products are purchased using Pi currency only.</p><p>Please ensure your shipping information is correct to guarantee timely delivery.</p>' }
        },
        about: {
            ar: { title: 'من نحن', body: '<p>الرفاعي ماركت هو متجر إلكتروني رائد على شبكة Pi Network، نهدف لتوفير أفضل المنتجات من عطور وإلكترونيات وملابس بأسعار تنافسية وبأعلى جودة.</p><p>نسعى لبناء مجتمع تجاري قوي يعتمد على الثقة والابتكار في عالم Web3.</p>' },
            en: { title: 'About Us', body: '<p>Al Rifai Market is a leading e-commerce store on the Pi Network. We aim to provide the best products in perfumes, electronics, and clothing at competitive prices and high quality.</p><p>We strive to build a strong commercial community based on trust and innovation in the Web3 world.</p>' }
        }
    };

    title.innerText = content[type][currentLang].title;
    body.innerHTML = content[type][currentLang].body;
    modal.classList.remove('hidden');
}

function closeInfoModal() {
    document.getElementById('infoModal').classList.add('hidden');
}

// ============================================================
// Admin Dashboard Logic
// ============================================================

async function verifyAdminAccess() {
    if (adminServerVerified) return true;
    if (!isAuthorizedAdminUser() || !piAccessToken) return false;
    try {
        const response = await fetch('/.netlify/functions/admin-auth', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ accessToken: piAccessToken })
        });
        const result = await response.json();
        adminServerVerified = response.ok && result.authorized === true;
        if (adminServerVerified) await hydrateCloudState();
        return adminServerVerified;
    } catch (error) {
        console.error('Admin access check failed:', error);
        adminServerVerified = false;
        return false;
    }
}

async function openAdminPin() {
    if (!isAuthorizedAdminUser() || !(await verifyAdminAccess())) {
        showToast(TRANSLATIONS[currentLang].adminAccessDenied);
        return;
    }
    const input = document.getElementById('adminPinInput');
    if (input) {
        input.value = '';
        input.focus();
    }
    document.getElementById('adminPinModal').classList.remove('hidden');
}
function closeAdminPin() {
    const input = document.getElementById('adminPinInput');
    if (input) input.value = '';
    document.getElementById('adminPinModal').classList.add('hidden');
}

async function verifyAdminPin() {
    if (!isAuthorizedAdminUser()) {
        closeAdminPin();
        showToast(TRANSLATIONS[currentLang].adminAccessDenied);
        return;
    }
    // Unlock audio and browser notifications synchronously from the PIN button gesture.
    primeNotificationAudio();
    requestNotificationPermission();
    if (!(await verifyAdminAccess())) {
        closeAdminPin();
        showToast(TRANSLATIONS[currentLang].adminAccessDenied);
        return;
    }
    const pin = document.getElementById('adminPinInput').value;
    if (pin === adminPIN) {
        isAdminAuthenticated = true;
        closeAdminPin();
        document.getElementById('adminDashboard').classList.remove('hidden');
        switchAdminTab('orders'); // Match the reference layout: Active Orders opens first
        startOrderMonitoring();
    } else {
        showToast(TRANSLATIONS[currentLang].wrongPin);
    }
}

function logoutAdmin() {
    stopOrderMonitoring();
    closeNewOrderNotification();
    isAdminAuthenticated = false;
    adminServerVerified = false;
    const input = document.getElementById('adminPinInput');
    if (input) input.value = '';
    document.getElementById('adminDashboard').classList.add('hidden');
    showToast(currentLang === 'ar' ? 'تم تسجيل الخروج من لوحة التحكم' : 'You have been logged out of the admin dashboard');
}

function switchAdminTab(tab, button = null) {
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    const tabIndex = { orders: 0, archive: 1, products: 2, security: 3 }[tab];
    const activeButton = button || document.querySelectorAll('.admin-tab')[tabIndex] || null;
    if (activeButton) activeButton.classList.add('active');
    const content = document.getElementById('adminTabContent');
    const label = currentLang === 'ar';
    
    if (tab === 'orders') {
        content.innerHTML = `<div class="admin-section-toolbar"><h3>${label ? 'طلبات العملاء النشطة' : 'Active Customer Orders'}</h3><div class="admin-section-actions"><button id="liveMonitorToggle" class="btn-live-monitor" type="button" onclick="toggleOrderMonitoring()" aria-pressed="false"><span class="live-monitor-dot" aria-hidden="true"></span><span data-live-monitor-label>${TRANSLATIONS[currentLang].liveMonitoring}</span></button><button id="enableSoundButton" class="btn-notification-sound" type="button" onclick="enableNotificationSound()" aria-pressed="false"><span aria-hidden="true">🔊</span><span data-sound-label>${TRANSLATIONS[currentLang].enableSound}</span></button><button class="btn-export-pdf" onclick="exportOrdersPDF('active')">📄 ${TRANSLATIONS[currentLang].exportPDF}</button><button class="btn-export-pdf" onclick="exportOrdersCSV('active')">📊 ${TRANSLATIONS[currentLang].exportCSV}</button></div></div><div class="form-group"><input type="search" value="${esc(adminOrderSearch.active)}" placeholder="${TRANSLATIONS[currentLang].searchOrders}" oninput="filterAdminOrders('active', this.value)"></div><div id="adminOrdersList">${renderAdminOrdersList('active')}</div>`;
    } else if (tab === 'archive') {
        content.innerHTML = `<div class="admin-section-toolbar"><h3>${label ? 'أرشيف الطلبات' : 'Order Archive'}</h3><div class="admin-section-actions"><button class="btn-export-pdf" onclick="exportOrdersPDF('archive')">📄 ${TRANSLATIONS[currentLang].exportPDF}</button><button class="btn-export-pdf" onclick="exportOrdersCSV('archive')">📊 ${TRANSLATIONS[currentLang].exportCSV}</button></div></div><div class="form-group"><input type="search" value="${esc(adminOrderSearch.archive)}" placeholder="${TRANSLATIONS[currentLang].searchOrders}" oninput="filterAdminOrders('archive', this.value)"></div><div id="adminOrdersList">${renderAdminOrdersList('archive')}</div>`;
    } else if (tab === 'products') {
        content.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; gap:12px;">
                <h3>${TRANSLATIONS[currentLang].adminProducts} (${PRODUCTS.length})</h3>
                <button class="btn-main" style="width:auto; padding:8px 15px; font-size:13px;" onclick="openProductEditModal()">+ ${TRANSLATIONS[currentLang].addNewProduct}</button>
            </div>
            <div style="display:flex; flex-direction:column; gap:12px;">
                ${PRODUCTS.map(p => `
                    <div class="admin-product-card">
                        <img src="${esc(p.img)}" class="admin-p-img" loading="lazy" onerror="this.onerror=null;this.src='img/products/${Number(p.id)||1}.svg'" alt="${esc(p.name_en)}">
                        <div class="admin-p-info">
                            <h4>${esc(currentLang === 'ar' ? p.name_ar : p.name_en)}</h4>
                            <p>π ${Number(p.price).toFixed(2)} • <span style="font-size:10px; color:#999;">${esc(TRANSLATIONS[currentLang][p.cat] || p.cat)}</span> • ${TRANSLATIONS[currentLang].stock}: ${productStock(p)}</p>
                        </div>
                        <div class="admin-p-actions">
                            <button class="btn-icon-admin btn-edit" onclick="openProductEditModal('${jsArg(p.id)}')">✏️</button>
                            <button class="btn-icon-admin btn-delete" onclick="deleteProduct('${jsArg(p.id)}')">🗑️</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    } else if (tab === 'security') {
        content.innerHTML = `
            <h3>${TRANSLATIONS[currentLang].adminSecurity}</h3>
            <div class="form-group"><label>${label ? 'الرقم السري الحالي' : 'Current PIN'}</label><input type="password" id="currPin" inputmode="numeric"></div>
            <div class="form-group"><label>${label ? 'الرقم السري الجديد (4 أرقام على الأقل)' : 'New PIN (Min 4 digits)'}</label><input type="password" id="newPin" inputmode="numeric" minlength="4"></div>
            <button class="btn-main" onclick="updateAdminPin()">${label ? 'تحديث الرقم السري' : 'Update PIN'}</button>
            <hr style="margin:28px 0;border:0;border-top:1px solid #eee;">
            <h3>${label ? 'بيانات خدمة العملاء' : 'Customer Support Details'}</h3>
            <div class="form-group"><label>${label ? 'البريد الإلكتروني' : 'Email'}</label><input type="email" id="supportEmail" value="${esc(supportSettings.email || '')}" placeholder="support@example.com"></div>
            <div class="form-group"><label>${label ? 'رقم الهاتف' : 'Phone number'}</label><input type="tel" id="supportPhone" value="${esc(supportSettings.phone || '')}" placeholder="+965..."></div>
            <button class="btn-main" onclick="saveSupportSettings()">${label ? 'حفظ بيانات الدعم' : 'Save Support Details'}</button>
            <hr style="margin:28px 0;border:0;border-top:1px solid #eee;">
            <h3>${label ? 'إعدادات التوصيل والطلب' : 'Delivery & Order Settings'}</h3>
            <div class="form-group"><label>${label ? 'دولة التوصيل' : 'Delivery country'}</label>
                <select id="shopDeliveryCountry"><option value=""${!shopSettings.deliveryCountry ? ' selected' : ''}>${label ? 'غير محددة — كل الدول' : 'Not set — all countries'}</option>${COUNTRIES.map(c => `<option value="${c.code}"${c.code === shopSettings.deliveryCountry ? ' selected' : ''}>${c[label ? 'ar' : 'en']}</option>`).join('')}</select>
            </div>
            <div class="form-group"><label>${label ? 'الحد الأدنى لقيمة الطلب π (0 = بدون حد)' : 'Minimum order value π (0 = off)'}</label><input type="number" id="shopMinOrder" step="0.01" min="0" value="${shopSettings.minOrder}"></div>
            <button class="btn-main" onclick="saveShopSettings()">${label ? 'حفظ إعدادات التوصيل' : 'Save Delivery Settings'}</button>
        `;
    }
    updateAdminCounts();
    updateLiveMonitoringControl();
}


// ---- Admin order search + Excel (CSV) export ----
const adminOrderSearch = { active: '', archive: '' };
function normalizeSearchText(value) {
    return String(value ?? '').toLowerCase()
        .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
        .replace(/\s+/g, ' ').trim();
}
function orderMatchesSearch(order, query) {
    const q = normalizeSearchText(query);
    if (!q) return true;
    const haystack = normalizeSearchText([
        formatOrderNumber(order), order.orderNumber, order.id,
        order.shipping?.name, order.shipping?.phone, order.customerUsername
    ].join(' '));
    return q.split(' ').every(part => haystack.includes(part));
}
function filteredAdminOrders(scope) {
    const list = scope === 'archive' ? archive : orders;
    return list.filter(o => orderMatchesSearch(o, adminOrderSearch[scope]));
}
function renderAdminOrdersList(scope) {
    const list = scope === 'archive' ? archive : orders;
    if (list.length === 0) return `<p style="padding:40px; text-align:center; color:#888;">${scope === 'archive' ? (currentLang === 'ar' ? 'لا توجد طلبات مؤرشفة.' : 'No archived orders.') : TRANSLATIONS[currentLang].noOrders}</p>`;
    const shown = filteredAdminOrders(scope);
    if (shown.length === 0) return `<p style="padding:40px; text-align:center; color:#888;">${TRANSLATIONS[currentLang].noSearchResults}</p>`;
    return shown.map(o => renderAdminOrderCard(o, scope === 'archive')).join('');
}
function filterAdminOrders(scope, value) {
    adminOrderSearch[scope] = value;
    const box = document.getElementById('adminOrdersList');
    if (box) box.innerHTML = renderAdminOrdersList(scope);
}
function csvCell(value) {
    let v = String(value ?? '');
    if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; // stop spreadsheet formula injection
    return '"' + v.replace(/"/g, '""') + '"';
}
function buildOrdersCSV(list) {
    const isArabic = currentLang === 'ar';
    const head = isArabic
        ? ['رقم الطلب', 'التاريخ', 'العميل', 'اسم المستخدم', 'الهاتف', 'العنوان', 'المدينة', 'الدولة', 'الحالة', 'المنتجات', 'الإجمالي π']
        : ['Order #', 'Date', 'Customer', 'Username', 'Phone', 'Address', 'City', 'Country', 'Status', 'Items', 'Total π'];
    const rows = list.map(o => {
        const items = getOrderItems(o).map(i => `${isArabic ? i.name_ar : i.name_en} ×${i.quantity} @ π${Number(i.price || 0).toFixed(2)}`).join(' | ');
        return [
            formatOrderNumber(o),
            new Date(o.timestamp).toLocaleString(isArabic ? 'ar' : 'en'),
            o.shipping?.name || '', o.customerUsername || '', o.shipping?.phone || '',
            o.shipping?.address || '', o.shipping?.city || '',
            o.shipping?.country ? countryName(o.shipping.country) : '',
            orderStatusLabel(o.status), items, Number(o.amount || 0).toFixed(2)
        ].map(csvCell).join(',');
    });
    return '\uFEFF' + [head.map(csvCell).join(','), ...rows].join('\r\n');
}

// Pi Browser print/export helpers: share first, copy fallback, always tell the user.
async function copyTextFallback(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
    try {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        const ok = document.execCommand('copy'); ta.remove(); return ok;
    } catch (e) { return false; }
}
async function shareFileOrCopy(file, textFallback, title) {
    // returns 'shared' | 'copied' | 'cancelled' | 'failed'
    try {
        if (navigator.share && file && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
            await navigator.share({ files: [file], title }); return 'shared';
        }
        if (navigator.share && textFallback) { await navigator.share({ title, text: textFallback }); return 'shared'; }
    } catch (e) { if (e && e.name === 'AbortError') return 'cancelled'; }
    if (textFallback && await copyTextFallback(textFallback)) return 'copied';
    return 'failed';
}
const shareExportFallback = shareFileOrCopy;
async function exportOrdersCSV(scope = 'active') {
    if (!isAuthorizedAdminUser() || !isAdminAuthenticated) {
        showToast(TRANSLATIONS[currentLang].adminAccessDenied);
        return;
    }
    const list = filteredAdminOrders(scope);
    const csv = buildOrdersCSV(list);
    const filename = `alrifai-market-orders-${scope}-${new Date().toISOString().slice(0, 10)}.csv`;
    let file = null;
    try { file = new File([csv], filename, { type: 'text/csv;charset=utf-8' }); } catch (e) {}
    const result = await shareExportFallback(file, csv, filename);
    if (result === 'shared') showToast(currentLang === 'ar' ? `تمت مشاركة ملف Excel (${list.length} طلب)` : `Excel file shared (${list.length} orders)`);
    else if (result === 'copied') showToast(currentLang === 'ar' ? 'تم نسخ بيانات الطلبات — الصقها في Excel' : 'Orders data copied — paste it into Excel');
    else if (result === 'cancelled') showToast(currentLang === 'ar' ? 'تم إلغاء التصدير' : 'Export cancelled');
    else showToast(currentLang === 'ar' ? 'تعذر التصدير داخل Pi Browser — جرّب مرة أخرى' : 'Export failed inside Pi Browser — try again');
}

function renderAdminOrderCard(o, isArchived = false, isUserView = false) {
    const orderNumber = formatOrderNumber(o);
    const items = getOrderItems(o);
    const itemsMarkup = items.length
        ? items.map(item => `<div class="order-item-row"><span>${esc(currentLang === 'ar' ? item.name_ar : item.name_en)}</span><span>${item.quantity} × π ${Number(item.price).toFixed(2)}</span></div>`).join('')
        : `<span style="color:#888;">${currentLang === 'ar' ? 'لا توجد تفاصيل منتجات محفوظة لهذا الطلب.' : 'No product details were saved for this order.'}</span>`;
    const printButton = `<button class="btn-print-order" onclick="printOrder('${jsArg(orderNumber)}')">🖨️ ${TRANSLATIONS[currentLang].printOrder}</button>`;
    const deleteAdminButton = `<button class="btn-delete-order" onclick="deleteAdminOrder('${jsArg(orderNumber)}', ${isArchived ? 'true' : 'false'})">🗑️ ${TRANSLATIONS[currentLang].deleteOrder}</button>`;
    const actionMarkup = isUserView
        ? `${printButton}<button class="btn-delete-order" onclick="deleteUserOrder('${jsArg(orderNumber)}')">🗑️ ${TRANSLATIONS[currentLang].deleteOrder}</button>`
        : `${printButton}${!isArchived ? `<button class="btn-main" style="padding:10px; font-size:13px;" onclick="archiveOrder('${jsArg(orderNumber)}')">${TRANSLATIONS[currentLang].archiveOrder}</button>` : ''}${deleteAdminButton}`;
    return `
            <div id="admin-order-${esc(orderNumber)}" class="admin-order-card">
            <div class="admin-order-header">
                <h4>${currentLang === 'ar' ? 'طلب رقم' : 'Order #'} ${esc(orderNumber)}</h4>
                <span style="font-size:11px; color:#999;">${esc(new Date(o.timestamp).toLocaleString())}</span>
            </div>
            <div class="admin-order-body">
                <strong>${currentLang === 'ar' ? 'العميل:' : 'Customer:'}</strong> ${esc(o.shipping?.name || '—')} (${esc(o.shipping?.phone || '—')})<br>
                <strong>${currentLang === 'ar' ? 'العنوان:' : 'Address:'}</strong> ${esc(o.shipping?.address || '—')}, ${esc(o.shipping?.city || '—')}${o.shipping?.country ? `, ${esc(countryName(o.shipping.country))}` : ''}<br>
                <strong>${TRANSLATIONS[currentLang].orderStatus}:</strong> <span style="font-weight:800;color:var(--brand-primary);">${esc(orderStatusLabel(o.status))}</span>${!isUserView && o.hiddenForCustomer ? ` <span style="font-size:11px;color:#b00020;font-weight:800;">(${TRANSLATIONS[currentLang].hiddenFromCustomer})</span>` : ''}<br>
                <strong>${currentLang === 'ar' ? 'الإجمالي:' : 'Total Amount:'}</strong> <span style="color:var(--brand-primary); font-weight:800;">π ${Number(o.amount || 0).toFixed(2)}</span>
                <div class="admin-order-items">
                    <strong>${currentLang === 'ar' ? 'المنتجات:' : 'Products:'}</strong>
                    ${itemsMarkup}
                </div>
            </div>
            ${isUserView ? '' : `<div class="form-group" style="margin-top:10px;"><label>${TRANSLATIONS[currentLang].orderStatus}</label>
                <select onchange="updateOrderStatus('${jsArg(orderNumber)}', this.value, ${isArchived ? 'true' : 'false'})">
                    ${ORDER_STATUSES.map(st => `<option value="${st}"${st === normalizeOrderStatus(o.status) ? ' selected' : ''}>${orderStatusLabel(st)}</option>`).join('')}
                </select></div>`}
            <div class="order-action-row">${actionMarkup}</div>
        </div>
    `;
}

function escapePrintText(value) {
    return String(value ?? '').replace(/[&<>\"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#039;' }[char]));
}

function printOrder(orderNumber) {
    const order = [...orders, ...archive].find(item => String(formatOrderNumber(item)) === String(orderNumber));
    const isOwner = order && user?.username && String(order.customerUsername || '').toLowerCase() === String(user.username).toLowerCase();
    if (!((isAuthorizedAdminUser() && isAdminAuthenticated) || isOwner)) {
        showToast(TRANSLATIONS[currentLang].adminAccessDenied);
        return;
    }
    if (!order) {
        showToast(currentLang === 'ar' ? 'لم يتم العثور على الطلب' : 'Order not found');
        return;
    }

    closeInvoicePreview();
    const items = getOrderItems(order);
    const isArabic = currentLang === 'ar';
    const invoiceLabel = isArabic ? 'فاتورة الطلب' : 'Order Invoice';
    const rows = items.length
        ? items.map(item => `<tr><td>${escapePrintText(isArabic ? item.name_ar : item.name_en)}</td><td>${Number(item.quantity || 1)}</td><td>π ${Number(item.price || 0).toFixed(2)}</td><td>π ${(Number(item.price || 0) * Number(item.quantity || 1)).toFixed(2)}</td></tr>`).join('')
        : `<tr><td colspan="4" class="invoice-empty-row">${isArabic ? 'لا توجد تفاصيل منتجات محفوظة لهذا الطلب.' : 'No product details were saved for this order.'}</td></tr>`;
    const orderId = escapePrintText(formatOrderNumber(order));
    const date = escapePrintText(new Date(order.timestamp).toLocaleString(isArabic ? 'ar' : 'en'));
    const customer = escapePrintText(order.shipping?.name || '—');
    const phone = escapePrintText(order.shipping?.phone || '—');
    const address = escapePrintText(order.shipping?.address || '—');
    const city = escapePrintText(order.shipping?.city || '—');
    const total = Number(order.amount || 0).toFixed(2);

    const overlay = document.createElement('div');
    overlay.id = 'invoicePreviewOverlay';
    overlay.className = 'invoice-preview-overlay';
    overlay.dir = isArabic ? 'rtl' : 'ltr';
    overlay.innerHTML = `<style>
        .invoice-preview-overlay{position:fixed;inset:0;z-index:100000;background:rgba(23,12,42,.78);overflow:auto;padding:22px 14px 42px;font-family:Cairo,Arial,sans-serif}
        .invoice-preview-shell{max-width:820px;margin:0 auto;background:#fff;border-radius:20px;box-shadow:0 24px 70px rgba(0,0,0,.35);overflow:hidden;color:#211a35}
        .invoice-preview-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;background:linear-gradient(135deg,#4b2685,#6f3db4);color:#fff;position:sticky;top:0;z-index:2}
        .invoice-preview-toolbar-title{font-size:16px;font-weight:800}
        .invoice-preview-toolbar-actions{display:flex;align-items:center;gap:8px}
        .invoice-preview-toolbar button{border:0;border-radius:10px;padding:10px 13px;font-family:inherit;font-weight:800;cursor:pointer}
        .invoice-print-button{background:#d4af37;color:#211a35}.invoice-save-button{background:#fff;color:#4b2685}.invoice-preview-toolbar button:disabled{opacity:.6;cursor:wait}
        .invoice-close-button{background:rgba(255,255,255,.18);color:#fff}
        .invoice-paper{padding:38px 42px 46px;min-height:700px}
        .invoice-brand{color:#d4af37;font-size:12px;font-weight:800;letter-spacing:2px;margin-bottom:5px}
        .invoice-paper h1{color:#4b2685;margin:0 0 6px;font-size:30px}
        .invoice-subtitle{color:#666;font-size:15px;margin-bottom:24px}
        .invoice-meta{background:#faf8ff;border:1px solid #e7def2;border-radius:14px;padding:16px 18px;line-height:1.9;margin-bottom:24px}
        .invoice-meta p{margin:2px 0}
        .invoice-meta strong{display:inline-block;min-width:112px;color:#4b2685}
        .invoice-paper h2{color:#4b2685;font-size:20px;margin:0 0 12px}
        .invoice-table{width:100%;border-collapse:collapse;margin-top:8px;font-size:13px}
        .invoice-table th,.invoice-table td{border:1px solid #e3dced;padding:11px 10px;text-align:start}
        .invoice-table th{background:#4b2685;color:#fff;font-weight:800}
        .invoice-table tr:nth-child(even){background:#fcfbfe}
        .invoice-empty-row{text-align:center!important;color:#777;padding:22px!important}
        .invoice-total{border-top:2px solid #d4af37;color:#4b2685;font-size:21px;font-weight:800;text-align:end;margin-top:22px;padding-top:14px}
        .invoice-footer{border-top:1px solid #eee;margin-top:42px;padding-top:14px;color:#888;font-size:12px;text-align:center}
        @media(max-width:600px){.invoice-preview-overlay{padding:0;background:#fff}.invoice-preview-shell{border-radius:0;min-height:100vh}.invoice-preview-toolbar{position:sticky}.invoice-preview-toolbar-title{font-size:13px}.invoice-preview-toolbar button{padding:9px 10px;font-size:12px}.invoice-paper{padding:24px 16px 34px}.invoice-paper h1{font-size:25px}.invoice-table{font-size:11px}.invoice-table th,.invoice-table td{padding:8px 6px}.invoice-meta strong{min-width:88px}}
        @media print{body>*:not(#invoicePreviewOverlay){display:none!important}body{margin:0!important;background:#fff!important}.invoice-preview-overlay{position:static!important;padding:0!important;background:#fff!important;overflow:visible!important}.invoice-preview-shell{max-width:none!important;box-shadow:none!important;border-radius:0!important}.invoice-preview-toolbar{display:none!important}.invoice-paper{padding:12mm!important;min-height:0!important}.invoice-footer{margin-top:28px}}
    </style>
    <div class="invoice-preview-shell">
        <div class="invoice-preview-toolbar">
            <div class="invoice-preview-toolbar-title">${invoiceLabel}</div>
            <div class="invoice-preview-toolbar-actions">
                <button class="invoice-print-button" type="button" data-invoice-action="print" onclick="return printInvoicePreview();">🖼️ ${isArabic ? 'عرض للطباعة' : 'View for Printing'}</button>
                <button class="invoice-save-button" type="button" data-invoice-action="save" onclick="return saveInvoiceImage();">⬇️ ${isArabic ? 'حفظ الصورة' : 'Save Image'}</button>
                <button class="invoice-save-button" type="button" data-invoice-action="share" onclick="return shareInvoice();">↗️ ${isArabic ? 'مشاركة' : 'Share'}</button>
                <button class="invoice-save-button" type="button" data-invoice-action="copy" onclick="return copyInvoiceText();">📋 ${isArabic ? 'نسخ' : 'Copy'}</button>
                <button class="invoice-close-button" type="button" data-invoice-action="close" onclick="return closeInvoicePreview();">✕ ${isArabic ? 'إغلاق' : 'Close'}</button>
            </div>
        </div>
        <article class="invoice-paper">
            <div class="invoice-brand">PI-ENABLED MARKETPLACE</div>
            <h1>Al Rifai Market</h1>
            <div class="invoice-subtitle">${invoiceLabel}</div>
            <div class="invoice-meta">
                <p><strong>${isArabic ? 'رقم الطلب:' : 'Order ID:'}</strong> ${orderId}</p>
                <p><strong>${isArabic ? 'التاريخ:' : 'Date:'}</strong> ${date}</p>
                <p><strong>${isArabic ? 'العميل:' : 'Customer:'}</strong> ${customer}</p>
                <p><strong>${isArabic ? 'الهاتف:' : 'Phone:'}</strong> ${phone}</p>
                <p><strong>${isArabic ? 'العنوان:' : 'Address:'}</strong> ${address}, ${city}${order.shipping?.country ? `, ${escapePrintText(countryName(order.shipping.country))}` : ''}</p>
                <p><strong>${isArabic ? 'حالة الطلب:' : 'Order status:'}</strong> ${escapePrintText(orderStatusLabel(order.status))}</p>
            </div>
            <h2>${isArabic ? 'تفاصيل المنتجات' : 'Product Details'}</h2>
            <table class="invoice-table">
                <thead><tr><th>${isArabic ? 'المنتج' : 'Product'}</th><th>${isArabic ? 'الكمية' : 'Qty'}</th><th>${isArabic ? 'السعر' : 'Price'}</th><th>${isArabic ? 'الإجمالي الفرعي' : 'Subtotal'}</th></tr></thead>
                <tbody>${rows}</tbody>
            </table>
            <div class="invoice-total">${isArabic ? 'الإجمالي: ' : 'Total: '}π ${total}</div>
            <div class="invoice-footer">Al Rifai Market • Pi Network • ${isArabic ? 'شكراً لتسوقك معنا' : 'Thank you for shopping with us'}</div>
        </article>
    </div>`;
    overlay.dataset.invoiceFilename = `alrifai-market-order-${formatOrderNumber(order)}-${new Date().toISOString().slice(0, 10)}.pdf`;
    document.body.appendChild(overlay);
    showToast(isArabic ? 'تم فتح الفاتورة داخل التطبيق — اختر طباعة أو حفظ PDF' : 'Invoice opened inside the app — choose Print or Save PDF');
}

function getInvoicePreviewContent() {
    const overlay = document.getElementById('invoicePreviewOverlay');
    const paper = overlay?.querySelector('.invoice-paper');
    if (!overlay || !paper) return null;
    const filename = overlay.dataset.invoiceFilename || `alrifai-market-order-${Date.now()}.pdf`;
    return { overlay, paper, filename };
}

function getInvoiceImageFilename() {
    const content = getInvoicePreviewContent();
    return (content?.filename || `alrifai-market-order-${Date.now()}.pdf`).replace(/\.pdf$/i, '.png');
}

async function renderInvoiceImage() {
    const content = getInvoicePreviewContent();
    if (!content) throw new Error('Invoice preview is unavailable');
    if (typeof html2pdf !== 'function') throw new Error('Local PDF/image renderer is unavailable');
    await new Promise(resolve => requestAnimationFrame(resolve));
    // html2pdf bundles html2canvas internally, even when it does not expose html2canvas globally.
    const worker = html2pdf().set({
        margin: 0,
        image: { type: 'png', quality: 1 },
        html2canvas: { scale: 1, useCORS: true, backgroundColor: '#ffffff', logging: false, imageTimeout: 8000 },
        jsPDF: { unit: 'px', format: [content.paper.scrollWidth, content.paper.scrollHeight] }
    }).from(content.paper);
    const renderTask = worker.toCanvas().get('canvas');
    return await Promise.race([
        renderTask,
        new Promise((_, reject) => setTimeout(() => reject(new Error('Invoice image generation timed out')), 15000))
    ]);
}

function closeInvoiceImagePreview() {
    document.getElementById('invoiceImagePreviewOverlay')?.remove();
}

function downloadInvoiceImage() {
    const image = document.querySelector('#invoiceImagePreviewOverlay img.invoice-image-preview');
    if (!image?.src) return;
    const isPiBrowser = /Pi Browser/i.test(navigator.userAgent || '') || /pibrowser/i.test(navigator.userAgent || '');
    if (isPiBrowser) {
        showToast(currentLang === 'ar' ? 'الفاتورة جاهزة: اضغط مطولاً على الصورة لحفظها أو مشاركتها، ولن يتم إغلاق التطبيق.' : 'Invoice ready: long-press the image to save or share it. The app will stay open.');
        return;
    }
    const link = document.createElement('a');
    link.href = image.src;
    link.download = getInvoiceImageFilename();
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast(currentLang === 'ar' ? 'تم تجهيز صورة الفاتورة — افتح التنزيلات أو اضغط مطولاً على الصورة' : 'Invoice image ready — open Downloads or long-press the image');
}

async function showInvoiceAsImage() {
    const content = getInvoicePreviewContent();
    if (!content) return;
    const actionButton = content.overlay.querySelector('[data-invoice-action="print"]');
    const oldLabel = actionButton?.textContent;
    if (actionButton) {
        actionButton.disabled = true;
        actionButton.textContent = currentLang === 'ar' ? 'جاري تجهيز الصورة...' : 'Preparing image...';
    }
    try {
        const canvas = await renderInvoiceImage();
        closeInvoiceImagePreview();
        const imageOverlay = document.createElement('div');
        imageOverlay.id = 'invoiceImagePreviewOverlay';
        imageOverlay.className = 'invoice-image-preview-overlay';
        imageOverlay.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
        const isArabic = currentLang === 'ar';
        const imageSrc = canvas.toDataURL('image/png');
        imageOverlay.innerHTML = `<div class="invoice-image-preview-shell"><div class="invoice-image-preview-header"><strong>${isArabic ? 'فاتورة الطلب — صورة جاهزة' : 'Order Invoice — Ready Image'}</strong><button type="button" onclick="return closeInvoiceImagePreview();">✕</button></div><p class="invoice-image-instructions">${isArabic ? 'اضغط مطولاً على الصورة لحفظها أو مشاركتها للطباعة.' : 'Long-press the image to save it or share it for printing.'}</p><img class="invoice-image-preview" src="${imageSrc}" alt="${isArabic ? 'صورة فاتورة الطلب' : 'Order invoice image'}"><div class="invoice-image-actions"><button type="button" onclick="return downloadInvoiceImage();">⬇️ ${isArabic ? 'حفظ الصورة' : 'Save Image'}</button><button type="button" onclick="return shareInvoice();">↗️ ${isArabic ? 'مشاركة' : 'Share'}</button><button type="button" onclick="return copyInvoiceText();">📋 ${isArabic ? 'نسخ' : 'Copy'}</button><button type="button" onclick="return closeInvoiceImagePreview();">${isArabic ? 'رجوع' : 'Back'}</button></div></div>`;
        document.body.appendChild(imageOverlay);
        showToast(isArabic ? 'ظهرت الفاتورة كصورة — اضغط مطولاً لحفظها أو طباعتها' : 'Invoice image is ready — long-press to save or print it');
    } catch (error) {
        console.error('Invoice image generation failed:', error);
        showToast(currentLang === 'ar' ? 'تعذر تجهيز الصورة — جرّب مرة أخرى' : 'Could not prepare the image — try again');
    } finally {
        if (actionButton) {
            actionButton.disabled = false;
            actionButton.textContent = oldLabel || (currentLang === 'ar' ? '🖼️ عرض للطباعة' : '🖼️ View for Printing');
        }
    }
}


async function copyInvoiceText() {
    const content = getInvoicePreviewContent();
    const text = content?.paper?.innerText || '';
    const ok = text && await copyTextFallback(text);
    showToast(ok ? (currentLang === 'ar' ? 'تم نسخ بيانات الفاتورة' : 'Invoice text copied')
                 : (currentLang === 'ar' ? 'تعذر نسخ الفاتورة' : 'Could not copy the invoice'));
    return ok;
}
async function shareInvoice() {
    const content = getInvoicePreviewContent();
    const text = content?.paper?.innerText || '';
    let file = null;
    try {
        const canvas = await renderInvoiceImage();
        const blob = await new Promise(r => canvas.toBlob(r, 'image/png'));
        if (blob) file = new File([blob], getInvoiceImageFilename(), { type: 'image/png' });
    } catch (e) {}
    const result = await shareFileOrCopy(file, text, currentLang === 'ar' ? 'فاتورة الطلب' : 'Order Invoice');
    if (result === 'shared') showToast(currentLang === 'ar' ? 'تمت مشاركة الفاتورة' : 'Invoice shared');
    else if (result === 'copied') showToast(currentLang === 'ar' ? 'تم نسخ بيانات الفاتورة — الصقها في أي مكان' : 'Invoice text copied — paste it anywhere');
    else if (result === 'cancelled') showToast(currentLang === 'ar' ? 'تم إلغاء المشاركة' : 'Share cancelled');
    else showToast(currentLang === 'ar' ? 'تعذرت المشاركة — اضغط «عرض للطباعة» واضغط مطولاً على الصورة' : 'Sharing failed — tap View for Printing and long-press the image');
}

function printInvoicePreview() {
    // Pi Browser can block window.print; show a real invoice image instead so it can be saved or shared.
    return showInvoiceAsImage();
}

async function saveInvoiceImage() {
    const existingImage = document.querySelector('#invoiceImagePreviewOverlay img.invoice-image-preview');
    if (existingImage) {
        downloadInvoiceImage();
        return;
    }
    await showInvoiceAsImage();
    setTimeout(downloadInvoiceImage, 250);
}

async function saveInvoicePDF() {
    // Kept as a compatibility alias for older cached buttons.
    return saveInvoiceImage();
}

function closeInvoicePreview() {
    document.getElementById('invoicePreviewOverlay')?.remove();
}

if (typeof window !== 'undefined') {
    window.printOrder = printOrder;
    window.printInvoicePreview = printInvoicePreview;
    window.shareInvoice = shareInvoice;
    window.copyInvoiceText = copyInvoiceText;
    window.saveInvoicePDF = saveInvoicePDF;
    window.closeInvoicePreview = closeInvoicePreview;
}

function exportOrdersPDF(scope = 'active') {
    if (!isAuthorizedAdminUser() || !isAdminAuthenticated) {
        showToast(TRANSLATIONS[currentLang].adminAccessDenied);
        return;
    }
    if (typeof html2pdf !== 'function') {
        showToast(currentLang === 'ar' ? 'تعذر تحميل أداة PDF، تحقق من اتصال الإنترنت' : 'The PDF tool could not load. Check your internet connection');
        return;
    }
    const selectedOrders = scope === 'archive' ? archive : orders;
    const isArabic = currentLang === 'ar';
    const report = document.createElement('div');
    report.className = 'pdf-report';
    report.dir = isArabic ? 'rtl' : 'ltr';
    report.style.cssText = 'position:fixed;left:0;top:0;width:794px;padding:34px;background:#ffffff;color:#211a35;z-index:99999;font-family:Cairo,Arial,sans-serif;';
    const orderSections = selectedOrders.length
        ? selectedOrders.map(order => {
            const items = getOrderItems(order);
            const rows = items.length
                ? items.map(item => `<tr><td>${escapePrintText(isArabic ? item.name_ar : item.name_en)}</td><td>${item.quantity}</td><td>π ${Number(item.price || 0).toFixed(2)}</td><td>π ${(Number(item.price || 0) * item.quantity).toFixed(2)}</td></tr>`).join('')
                : `<tr><td colspan="4">${isArabic ? 'لا توجد تفاصيل منتجات محفوظة لهذا الطلب.' : 'No product details were saved for this order.'}</td></tr>`;
            return `<section style="border:1px solid #e4dcef;border-radius:14px;padding:18px;margin:0 0 18px;page-break-inside:avoid;"><h2 style="color:#4b2685;margin:0 0 12px;font-size:20px;">${isArabic ? 'طلب رقم' : 'Order #'} ${escapePrintText(formatOrderNumber(order))}</h2><div style="background:#faf8ff;border-radius:10px;padding:12px;line-height:1.8;font-size:12px;"><div><b>${isArabic ? 'العميل:' : 'Customer:'}</b> ${escapePrintText(order.shipping?.name || '—')}</div><div><b>${isArabic ? 'الهاتف:' : 'Phone:'}</b> ${escapePrintText(order.shipping?.phone || '—')}</div><div><b>${isArabic ? 'العنوان:' : 'Address:'}</b> ${escapePrintText(order.shipping?.address || '—')}, ${escapePrintText(order.shipping?.city || '—')}</div><div><b>${isArabic ? 'التاريخ:' : 'Date:'}</b> ${escapePrintText(new Date(order.timestamp).toLocaleString(isArabic ? 'ar' : 'en'))}</div></div><table style="width:100%;border-collapse:collapse;margin-top:12px;font-size:11px;"><thead><tr style="background:#4b2685;color:#fff;"><th style="padding:8px;text-align:start;">${isArabic ? 'المنتج' : 'Product'}</th><th style="padding:8px;text-align:start;">${isArabic ? 'الكمية' : 'Qty'}</th><th style="padding:8px;text-align:start;">${isArabic ? 'السعر' : 'Price'}</th><th style="padding:8px;text-align:start;">${isArabic ? 'الإجمالي' : 'Subtotal'}</th></tr></thead><tbody>${rows}</tbody></table><div style="text-align:end;color:#4b2685;font-size:16px;font-weight:800;margin-top:12px;">${isArabic ? 'الإجمالي: ' : 'Total: '}π ${Number(order.amount || 0).toFixed(2)}</div></section>`;
        }).join('')
        : `<p style="text-align:center;padding:40px;color:#777;">${isArabic ? 'لا توجد طلبات في هذا القسم.' : 'There are no orders in this section.'}</p>`;
    report.innerHTML = `<header style="border-bottom:3px solid #d4af37;padding-bottom:14px;margin-bottom:22px;"><div style="color:#d4af37;font-size:12px;font-weight:800;letter-spacing:2px;">PI-ENABLED MARKETPLACE</div><h1 style="color:#4b2685;margin:5px 0;font-size:28px;">Al Rifai Market</h1><div style="font-size:16px;">${escapePrintText(TRANSLATIONS[currentLang].reportTitle)} — ${scope === 'archive' ? (isArabic ? 'الأرشيف' : 'Archive') : (isArabic ? 'النشطة' : 'Active')}</div><div style="color:#777;font-size:11px;margin-top:5px;">${escapePrintText(new Date().toLocaleString(isArabic ? 'ar' : 'en'))}</div></header>${orderSections}`;
    document.body.appendChild(report);
    const fileDate = new Date().toISOString().slice(0, 10);
    const filename = `alrifai-market-orders-${scope}-${fileDate}.pdf`;
    html2pdf().set({
        margin: 0.35,
        filename,
        image: { type: 'jpeg', quality: 0.96 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['css', 'legacy'] }
    }).from(report).save().then(() => {
        showToast(isArabic ? 'تم تنزيل تقرير PDF بنجاح' : 'PDF report downloaded successfully');
    }).catch(error => {
        console.error('PDF export failed:', error);
        showToast(isArabic ? 'تعذر إنشاء تقرير PDF' : 'Could not create the PDF report');
    }).finally(() => report.remove());
}

function updateAdminCounts() {
    const active = document.getElementById('activeOrdersCount');
    const arch = document.getElementById('archiveOrdersCount');
    const prod = document.getElementById('manageProductsCount');
    if (active) active.innerText = orders.length;
    if (arch) arch.innerText = archive.length;
    if (prod) prod.innerText = PRODUCTS.length;
}

async function updateOrderStatus(orderNumber, status, isArchived = false) {
    if (!ORDER_STATUSES.includes(status)) return;
    const list = isArchived ? archive : orders;
    const target = list.find(o => String(formatOrderNumber(o)) === String(orderNumber));
    if (!target) return;
    const prevStatus = target.status;
    target.status = status;
    persistOrders();
    const saved = await syncAdminStateToCloud(false);
    if (!saved) {
        target.status = prevStatus;
        persistOrders();
        showToast(currentLang === 'ar' ? 'فشل حفظ حالة الطلب على الخادم' : 'Could not save order status on the server');
        switchAdminTab(isArchived ? 'archive' : 'orders');
        return;
    }
    showToast(currentLang === 'ar' ? 'تم تحديث حالة الطلب' : 'Order status updated');
}

async function archiveOrder(id) {
    const idx = orders.findIndex(o => String(formatOrderNumber(o)) === String(id));
    if (idx === -1) return;
    const prevOrders = orders, prevArchive = archive;
    archive = [orders[idx], ...archive];
    orders = orders.filter((_, i) => i !== idx);
    persistOrders();
    const saved = await syncAdminStateToCloud(false);
    if (!saved) {
        orders = prevOrders; archive = prevArchive; persistOrders();
        showToast(currentLang === 'ar' ? 'فشل الحفظ على الخادم؛ لم يتم نقل الطلب' : 'Server save failed; order not archived');
        return;
    }
    switchAdminTab('orders');
    showToast(currentLang === 'ar' ? 'تم نقل الطلب إلى الأرشيف' : 'Order moved to archive');
}

async function deleteAdminOrder(orderNumber, isArchived = false) {
    if (!confirm(currentLang === 'ar' ? 'هل تريد حذف هذا الطلب نهائياً؟' : 'Delete this order permanently?')) return;
    const prevOrders = orders, prevArchive = archive;
    if (isArchived) archive = archive.filter(order => String(formatOrderNumber(order)) !== String(orderNumber));
    else orders = orders.filter(order => String(formatOrderNumber(order)) !== String(orderNumber));
    if (orders.length === prevOrders.length && archive.length === prevArchive.length) return;
    persistOrders();
    const saved = await syncAdminStateToCloud(false);
    if (!saved) {
        orders = prevOrders; archive = prevArchive; persistOrders();
        showToast(currentLang === 'ar' ? 'فشل الحفظ على الخادم؛ لم يتم حذف الطلب' : 'Server save failed; order not deleted');
        return;
    }
    switchAdminTab(isArchived ? 'archive' : 'orders');
    showToast(TRANSLATIONS[currentLang].orderDeleted);
}
async function deleteArchivedOrder(orderNumber) { return deleteAdminOrder(orderNumber, true); }

async function deleteUserOrder(orderNumber) {
    // Labelled "delete" for the customer, but only hides the order from
    // their history — the admin record stays complete.
    if (!confirm(currentLang === 'ar' ? 'هل تريد حذف هذا الطلب من سجل طلباتك؟' : 'Delete this order from your order history?')) return;
    const target = [...orders, ...archive].find(o => String(formatOrderNumber(o)) === String(orderNumber));
    if (!target || target.hiddenForCustomer) return;
    target.hiddenForCustomer = true;
    persistOrders();
    let saved = true;
    if (piAccessToken) {
        try {
            const result = await cloudRequest('POST', { action: 'hide-order', orderNumber: String(orderNumber), paymentId: target.paymentId || null });
            saved = result?.ok === true;
            if (result?.updatedAt) cloudUpdatedAt = Number(result.updatedAt);
        } catch (error) { saved = false; }
    }
    if (!saved) {
        target.hiddenForCustomer = false; persistOrders();
        showToast(currentLang === 'ar' ? 'فشل الحفظ على الخادم؛ لم يتم حذف الطلب' : 'Server save failed; order not deleted');
        return;
    }
    renderOrders();
    showToast(TRANSLATIONS[currentLang].orderDeleted);
}

async function updateAdminPin() {
    const curr = document.getElementById('currPin').value;
    const next = document.getElementById('newPin').value.trim();
    if (curr !== adminPIN) {
        showToast(TRANSLATIONS[currentLang].wrongPin);
        return;
    }
    if (!/^\d{4,32}$/.test(next)) {
        showToast(currentLang === 'ar' ? 'الرقم السري الجديد لازم يكون أرقام، 4 على الأقل' : 'New PIN must be at least 4 digits');
        return;
    }
    const prevPin = adminPIN;
    adminPIN = next;
    const saved = await syncAdminStateToCloud(false);
    if (!saved) {
        adminPIN = prevPin;
        showToast(currentLang === 'ar' ? 'فشل حفظ كلمة السر على الخادم؛ لم تتغير' : 'Could not save the PIN on the server; unchanged');
        return;
    }
    writePersistentValue('alrifai_admin_pin', adminPIN);
    document.getElementById('currPin').value = '';
    document.getElementById('newPin').value = '';
    showToast(TRANSLATIONS[currentLang].pinUpdated);
}

async function persistProducts() {
    writePersistentValue(PRODUCT_STORAGE_KEY, PRODUCTS);
    // Product edits must wait for the server response. Previously this used
    // the fire-and-forget queue, so saveProduct() always received undefined
    // and treated a successful request as a failed save.
    return await syncAdminStateToCloud(false);
}

async function saveSupportSettings() {
    const prev = supportSettings;
    supportSettings = {
        email: document.getElementById('supportEmail')?.value.trim() || '',
        phone: document.getElementById('supportPhone')?.value.trim() || ''
    };
    if (supportSettings.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(supportSettings.email)) {
        supportSettings = prev;
        showToast(currentLang === 'ar' ? 'أدخل بريداً إلكترونياً صحيحاً' : 'Enter a valid email address');
        return;
    }
    const saved = await syncAdminStateToCloud(false);
    if (!saved) {
        supportSettings = prev;
        showToast(currentLang === 'ar' ? 'فشل حفظ بيانات الدعم على الخادم؛ لم تتغير' : 'Could not save support details on the server; unchanged');
        return;
    }
    writePersistentValue('alrifai_support_settings', supportSettings);
    showToast(currentLang === 'ar' ? 'تم حفظ بيانات خدمة العملاء' : 'Customer support details saved');
}

async function saveShopSettings() {
    const prev = shopSettings;
    shopSettings = normalizeShopSettings({
        deliveryCountry: document.getElementById('shopDeliveryCountry')?.value,
        minOrder: document.getElementById('shopMinOrder')?.value
    });
    const saved = await syncAdminStateToCloud(false);
    if (!saved) {
        shopSettings = prev;
        showToast(currentLang === 'ar' ? 'فشل حفظ إعدادات التوصيل على الخادم؛ لم تتغير' : 'Could not save delivery settings on the server; unchanged');
        return;
    }
    writePersistentValue('alrifai_shop_settings', shopSettings);
    showToast(currentLang === 'ar' ? 'تم حفظ إعدادات التوصيل والطلب' : 'Delivery and order settings saved');
}

function openProductEditModal(id = null) {
    const modal = document.getElementById('productEditModal');
    const form = document.getElementById('productEditForm');
    const fileInput = document.getElementById('editProductImageFile');
    if (!modal || !form) return;
    const existing = (id !== null && id !== '') ? PRODUCTS.find(x => String(x.id) === String(id)) : null;
    if (id !== null && id !== '' && !existing) return;
    modal.classList.remove('hidden');
    if (fileInput) fileInput.value = '';
    if (existing) {
        const p = existing;
        document.getElementById('editModalTitle').innerText = TRANSLATIONS[currentLang].editProduct;
        document.getElementById('editProductId').value = p.id;
        document.getElementById('editProductCat').value = p.cat;
        document.getElementById('editProductNameAr').value = p.name_ar;
        document.getElementById('editProductNameEn').value = p.name_en;
        document.getElementById('editProductPrice').value = p.price;
        document.getElementById('editProductStock').value = productStock(p);
        document.getElementById('editProductImg').value = p.img || '';
        document.getElementById('editProductDescAr').value = p.desc_ar || '';
        document.getElementById('editProductDescEn').value = p.desc_en || '';
        setProductImagePreview(p.img || '');
    } else {
        document.getElementById('editModalTitle').innerText = TRANSLATIONS[currentLang].addNewProduct;
        form.reset();
        document.getElementById('editProductId').value = '';
        document.getElementById('editProductStock').value = DEFAULT_STOCK;
        document.getElementById('editProductImg').value = '';
        setProductImagePreview('');
    }
}

function setProductImagePreview(src) {
    const preview = document.getElementById('editProductImagePreview');
    const placeholder = document.getElementById('editProductImagePlaceholder');
    const hiddenInput = document.getElementById('editProductImg');
    if (hiddenInput) hiddenInput.value = src || '';
    if (!preview || !placeholder) return;
    if (src) {
        preview.src = src;
        preview.classList.remove('hidden');
        placeholder.classList.add('hidden');
    } else {
        preview.removeAttribute('src');
        preview.classList.add('hidden');
        placeholder.classList.remove('hidden');
    }
}

function handleProductImageFile(input) {
    const file = input && input.files ? input.files[0] : null;
    if (!file) return;
    if (!file.type.startsWith('image/')) {
        showToast(TRANSLATIONS[currentLang].imageRequired);
        input.value = '';
        return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
        const source = new Image();
        source.onload = () => {
            const maxSide = 900;
            const scale = Math.min(1, maxSide / Math.max(source.width, source.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(source.width * scale));
            canvas.height = Math.max(1, Math.round(source.height * scale));
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
            setProductImagePreview(canvas.toDataURL('image/jpeg', 0.78));
        };
        source.onerror = () => showToast(TRANSLATIONS[currentLang].imageRequired);
        source.src = event.target.result;
    };
    reader.onerror = () => showToast(TRANSLATIONS[currentLang].imageRequired);
    reader.readAsDataURL(file);
}

function closeProductEditModal() { document.getElementById('productEditModal').classList.add('hidden'); }

async function saveProduct(e) {
    e.preventDefault();
    const id = document.getElementById('editProductId').value;
    const nameAr = document.getElementById('editProductNameAr').value.trim();
    const nameEn = document.getElementById('editProductNameEn').value.trim();
    const descAr = document.getElementById('editProductDescAr').value.trim();
    const descEn = document.getElementById('editProductDescEn').value.trim();
    if (!nameAr || !nameEn || !descAr || !descEn) {
        showToast(currentLang === 'ar' ? 'أكمل أسماء المنتج والوصف بالعربية والإنجليزية' : 'Complete the Arabic and English names and descriptions');
        return;
    }
    const image = document.getElementById('editProductImg').value.trim();
    if (!image) {
        showToast(TRANSLATIONS[currentLang].imageRequired);
        return;
    }
    const price = parseFloat(document.getElementById('editProductPrice').value);
    if (!Number.isFinite(price) || price <= 0) {
        showToast(currentLang === 'ar' ? 'أدخل سعراً صحيحاً للمنتج' : 'Enter a valid product price');
        return;
    }
    const stockInput = parseInt(document.getElementById('editProductStock')?.value, 10);
    const pData = {
        stock: Number.isFinite(stockInput) ? Math.max(0, stockInput) : DEFAULT_STOCK,
        cat: document.getElementById('editProductCat').value,
        name_ar: nameAr,
        name_en: nameEn,
        price,
        img: image,
        desc_ar: descAr,
        desc_en: descEn,
        rating: 4.7,
        reviews: 50
    };
    const prevProducts = PRODUCTS;
    if (id) {
        const idx = PRODUCTS.findIndex(x => String(x.id) === String(id));
        if (idx === -1) return;
        PRODUCTS = PRODUCTS.map((x, i) => i === idx ? { ...x, ...pData } : x);
    } else {
        pData.id = Date.now();
        PRODUCTS = [pData, ...PRODUCTS];
    }
    const saved = await persistProducts();
    if (!saved) {
        PRODUCTS = prevProducts;
        writePersistentValue(PRODUCT_STORAGE_KEY, PRODUCTS);
        showToast(currentLang === 'ar' ? 'فشل حفظ المنتج على الخادم؛ لم يتم الحفظ' : 'Server save failed; product not saved');
        return;
    }
    closeProductEditModal();
    switchAdminTab('products');
    renderCurrentView();
    showToast(TRANSLATIONS[currentLang].productSaved);
}

async function deleteProduct(id) {
    if (!confirm(currentLang === 'ar' ? 'هل أنت متأكد؟' : 'Are you sure?')) return;
    const prevProducts = PRODUCTS;
    PRODUCTS = PRODUCTS.filter(x => String(x.id) !== String(id));
    if (PRODUCTS.length === prevProducts.length) return;
    const saved = await persistProducts();
    if (!saved) {
        PRODUCTS = prevProducts;
        writePersistentValue(PRODUCT_STORAGE_KEY, PRODUCTS);
        showToast(currentLang === 'ar' ? 'فشل حذف المنتج على الخادم؛ لم يتم الحذف' : 'Server save failed; product not deleted');
        return;
    }
    switchAdminTab('products');
    renderCurrentView();
    showToast(TRANSLATIONS[currentLang].productDeleted);
}

// ============================================================
// Pi Network & Payments (UNTOUCHED CORE)
// ============================================================

let piInitPromise = null;
async function ensurePiReady() {
    if (!window.Pi) throw new Error('Pi SDK is unavailable');
    if (!piInitPromise) piInitPromise = Pi.init({ version: "2.0", sandbox: window.location.hostname === 'sandbox.minepi.com' });
    await piInitPromise;
}
async function authenticate() {
    try {
        await ensurePiReady();
        const auth = await Promise.race([
            Pi.authenticate(["username", "payments", "wallet_address"], (p) => {
                if (p?.identifier && p?.transaction?.txid) {
                    fetch('/.netlify/functions/complete', { method: 'POST', body: JSON.stringify({ paymentId: p.identifier, txid: p.transaction.txid }) });
                }
            }),
            new Promise((_, reject) => setTimeout(() => reject(new Error('Pi login timed out')), 60000))
        ]);
        const res = await fetch('/.netlify/functions/auth', { method: 'POST', body: JSON.stringify({ accessToken: auth.accessToken }) });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.user) throw new Error('Pi session verification failed');
        piAccessToken = auth.accessToken;
        user = data.user;
        writePersistentValue('alrifai_profile', user);
        await hydrateCloudState();
        if (!isAuthorizedAdminUser()) {
            isAdminAuthenticated = false;
            document.getElementById('adminDashboard')?.classList.add('hidden');
        }
        updateUI();
    } catch (err) {
        console.error(err);
        showToast(currentLang === 'ar' ? 'تعذر تسجيل الدخول عبر Pi. تأكد أنك داخل متصفح Pi وحاول مرة أخرى.' : 'Pi sign-in failed. Make sure you are in Pi Browser and try again.');
    }
}

// A2U test reward UI removed after the five Testnet transfers completed; backend function kept as backup.

async function handleCheckout(e) {
    e.preventDefault();
    if (!cart.length) {
        showToast(currentLang === 'ar' ? 'السلة فارغة' : 'Cart is empty');
        return;
    }
    if (!user || !piAccessToken) {
        closeAllSheets();
        showTab('account');
        showToast(currentLang === 'ar' ? 'سجّل الدخول عبر Pi لإتمام الشراء' : 'Sign in with Pi to complete your purchase');
        return;
    }
    const total = Math.round(cart.reduce((s, x) => s + Number(x.price || 0), 0) * 100) / 100;
    const shipData = {
        name: document.getElementById('shipName').value.trim(),
        phone: document.getElementById('shipPhone').value.trim(),
        address: document.getElementById('shipAddress').value.trim(),
        city: document.getElementById('shipCity').value.trim(),
        country: normalizeCountry(document.getElementById('shipCountry')?.value) || ''
    };
    const ruleError = validateCheckoutRules(shipData.country);
    if (ruleError) { updateCheckoutCountryWarning(); showToast(ruleError); return; }
    if (!shipData.name || !shipData.phone || !shipData.address || !shipData.city) {
        showToast(currentLang === 'ar' ? 'أكمل بيانات التوصيل' : 'Complete the shipping details');
        return;
    }
    const orderItems = [...cart];
    try {
        showToast(TRANSLATIONS[currentLang].creatingPayment);
        await ensurePiReady();
        const payment = await Pi.createPayment({
            amount: total,
            memo: `Order from ${shipData.name}`,
            metadata: { items: orderItems.map(i => i.id), shipping: shipData }
        }, {
            onReadyForServerApproval: (id) => fetch('/.netlify/functions/approve', { method: 'POST', body: JSON.stringify({ paymentId: id }) }),
            onReadyForServerCompletion: (id, txid) => {
                const orderNumber = getNextOrderNumber();
                const newOrder = { id: orderNumber, orderNumber, paymentId: id, amount: total, shipping: shipData, items: orderItems, timestamp: Date.now(), status: 'new', customerUsername: user?.username || '' };
                orders.unshift(newOrder);
                for (const item of orderItems) {
                    const prod = PRODUCTS.find(x => String(x.id) === String(item.id));
                    if (prod) prod.stock = Math.max(0, productStock(prod) - 1);
                }
                writePersistentValue(PRODUCT_STORAGE_KEY, PRODUCTS);
                persistOrders();
                syncOrderToCloud(newOrder).then(saved => {
                    if (!saved) showToast(currentLang === 'ar' ? 'تم الدفع، لكن تعذر حفظ الطلب على الخادم — تواصل مع الدعم' : 'Payment done, but the order could not be saved on the server — contact support');
                });
                notifyForNewOrder(newOrder);
                fetch('/.netlify/functions/complete', { method: 'POST', body: JSON.stringify({ paymentId: id, txid }) });
                showSuccessScreen(newOrder);
            },
            onCancel: () => showToast('Cancelled'),
            onError: (err) => showToast(TRANSLATIONS[currentLang].orderError)
        });
    } catch (err) { showToast(TRANSLATIONS[currentLang].orderError); }
}

function showSuccessScreen(order) {
    const main = document.getElementById('mainContent');
    const items = getOrderItems(order);
    const itemsMarkup = items.map(item => `
                <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
                    <strong>${esc(currentLang === 'ar' ? item.name_ar : item.name_en)}</strong>
                    <span>${item.quantity} x π ${Number(item.price).toFixed(2)}</span>
                </div>`).join('');
    main.innerHTML = `
        <div class="success-screen">
            <div class="success-icon"><span>π</span></div>
            <h2>${TRANSLATIONS[currentLang].orderSuccess}</h2>
            <p>${currentLang === 'ar' ? 'تم استلام دفعتك عبر Pi' : 'Your Pi payment has been received'}</p>
            <p style="font-size:13px;color:#888;">${currentLang === 'ar' ? 'طلب تجريبي على Testnet بـ Test-Pi، ولن يتم شحن أي منتج.' : 'Testnet demo order paid in Test-Pi; no product will be shipped.'}</p>
            <div class="admin-order-card" style="text-align:left;">
                <h4 style="margin-bottom:15px;">${currentLang === 'ar' ? 'طلب رقم' : 'Order #'} ${esc(formatOrderNumber(order))}</h4>
                ${itemsMarkup}
                <p style="font-size:12px; color:#888; margin-top:15px;">${currentLang === 'ar' ? 'عنوان التوصيل' : 'Delivery address'}</p>
                <p style="font-size:13px;">${esc(order.shipping?.address || '—')}, ${esc(order.shipping?.city || '—')}</p>
                <hr style="margin:20px 0; border:0; border-top:1px solid #EEE;">
                <div style="display:flex; justify-content:space-between; font-weight:800; font-size:18px; color:var(--brand-primary);">
                    <span>${currentLang === 'ar' ? 'الإجمالي المدفوع' : 'Total paid'}</span>
                    <span>π ${Number(order.amount || 0).toFixed(2)}</span>
                </div>
            </div>
            <button class="btn-main" onclick="showTab('home')">${TRANSLATIONS[currentLang].continueShopping}</button>
        </div>
    `;
    cart = []; updateCartUI(); closeAllSheets();
}

// Helper functions
function toggleLang() { currentLang = currentLang === 'ar' ? 'en' : 'ar'; writePersistentValue('alrifai_lang', currentLang); updateUI(); }
function openSheet(id) { document.getElementById(id).classList.add('active'); document.getElementById('commonOverlay').classList.add('active'); }
function closeAllSheets() { document.querySelectorAll('.bottom-sheet').forEach(s => s.classList.remove('active')); document.getElementById('commonOverlay').classList.remove('active'); }
function openCheckout() {
    if (!cart.length) {
        showToast(currentLang === 'ar' ? 'السلة فارغة' : 'Cart is empty');
        return;
    }
    if (!user) {
        closeAllSheets();
        showTab('account');
        showToast(currentLang === 'ar' ? 'سجّل الدخول عبر Pi لإتمام الشراء' : 'Sign in with Pi to complete your purchase');
        return;
    }
    populateCheckoutCountries();
    openSheet('checkoutSheet');
}
function addToCart(id) {
    const p = PRODUCTS.find(x => x.id == id);
    if (!p) return;
    const inCart = cart.filter(x => String(x.id) === String(p.id)).length;
    if (productStock(p) <= inCart) { showToast(TRANSLATIONS[currentLang].outOfStock); return; }
    cart.push(p); updateCartUI();
    showToast(currentLang==='ar'?`تمت إضافة ${p.name_ar}`:`Added ${p.name_en}`);
}
function updateCartUI() {
    const count = document.getElementById('cartCount');
    if (count) { count.innerText = cart.length; count.classList.toggle('hidden', cart.length === 0); }
    const content = document.getElementById('cartContent');
    const footer = document.getElementById('cartFooter');
    if (!content || !footer) return;
    if (cart.length === 0) { content.innerHTML = `<div style="text-align:center; padding:40px; color:#888">${TRANSLATIONS[currentLang].cartEmpty}</div>`; footer.classList.add('hidden'); }
    else {
        const total = cart.reduce((s, x) => s + Number(x.price || 0), 0);
        content.innerHTML = cart.map((item, i) => `<div style="display:flex; gap:15px; margin-bottom:15px; align-items:center; background:#F9F9F9; padding:10px; border-radius:12px;"><img src="${esc(item.img)}" onerror="this.onerror=null;this.src='img/products/${Number(item.id)||1}.svg'" style="width:50px; height:50px; border-radius:8px; object-fit:cover"><div style="flex:1"><div style="font-weight:700; font-size:13px">${esc(currentLang==='ar'?item.name_ar:item.name_en)}</div><div style="color:var(--brand-primary); font-weight:800">π ${Number(item.price).toFixed(2)}</div></div><button onclick="removeFromCart(${i})" style="background:none; border:0; color:var(--danger); cursor:pointer;">✕</button></div>`).join('');
        document.getElementById('cartTotal').innerText = `π ${total.toFixed(2)}`;
        footer.classList.remove('hidden');
    }
}
function removeFromCart(index) { cart.splice(index, 1); updateCartUI(); }
function togglePinVisibility() {
    const input = document.getElementById('adminPinInput');
    if (input) input.type = input.type === 'password' ? 'text' : 'password';
}
function showToast(msg) { const t = document.getElementById('mainToast'); t.innerText = msg; t.classList.add('active'); setTimeout(() => t.classList.remove('active'), 3000); }
function logout() {
    stopOrderMonitoring();
    closeNewOrderNotification();
    user = null;
    piAccessToken = '';
    adminServerVerified = false;
    isAdminAuthenticated = false;
    document.getElementById('adminDashboard')?.classList.add('hidden');
    try { localStorage.removeItem('alrifai_profile'); } catch (error) {}
    writePersistentValue('alrifai_profile', null);
    updateUI();
}

document.addEventListener('DOMContentLoaded', async () => {
    await hydratePersistentState();
    updateUI();
    // Server catalogue for everyone, signed in or not.
    if (await loadPublicCloudState()) updateUI();
});
