// ============================================================
//  I18N DICTIONARY
// ============================================================
const i18n = {
    ru: {
        nav_iphone: "iPhone",
        nav_mac: "Mac",
        nav_shop: "Магазин",
        hero_eyebrow: "Новая коллекция 2026",
        hero_title: "Создан, чтобы<br><em>вдохновлять.</em>",
        hero_subtitle: "Испытайте вершину дизайна и технологий. Каждый продукт создан с абсолютной точностью.",
        hero_cta_iphone: "Смотреть iPhone",
        hero_cta_macbook: "Открыть MacBook",
        search_placeholder: "Поиск моделей...",
        filter_all: "Все",
        iphone_tag: "Смартфон",
        iphone_desc: "Самые передовые смартфоны в мире.",
        macbook_tag: "Персональный компьютер",
        macbook_desc: "Невероятно тонкий. Потрясающе мощный.",
        footer_copy: "© 2026 Apple Inc. Showcase — Сделано с ♥",
        footer_privacy: "Конфиденциальность",
        footer_terms: "Условия",
        footer_support: "Поддержка",
        view_details: "Подробнее",
        spec_chip: "Чип",
        spec_display: "Экран",
        spec_storage: "Память",
        spec_security: "Безопасность",
        spec_ram: "ОЗУ",
        spec_battery: "Батарея",
        modal_specs_title: "Технические спецификации"
    },
    kg: {
        nav_iphone: "iPhone",
        nav_mac: "Mac",
        nav_shop: "Дүкөн",
        hero_eyebrow: "Жаңы коллекция 2026",
        hero_title: "Идея берүү үчүн<br><em>жаратылган.</em>",
        hero_subtitle: "Дизайн менен технологиянын туу чокусун сезиңиз. Ар бир продукт кемчиликсиз тактык менен жасалган.",
        hero_cta_iphone: "iPhone көрүү",
        hero_cta_macbook: "MacBook ачуу",
        search_placeholder: "Моделдерди издөө...",
        filter_all: "Баары",
        iphone_tag: "Смартфон",
        iphone_desc: "Дүйнөдөгү эң алдыңкы смартфондор.",
        macbook_tag: "Жеке компьютер",
        macbook_desc: "Укмуштуудай ичке. Тан калыштуу күчтүү.",
        footer_copy: "© 2026 Apple Inc. Showcase — ♥ менен жасалды",
        footer_privacy: "Купуялуулук",
        footer_terms: "Шарттар",
        footer_support: "Колдоо",
        view_details: "Кененирээк",
        spec_chip: "Чип",
        spec_display: "Экран",
        spec_storage: "Эс тутум",
        spec_security: "Коопсуздук",
        spec_ram: "ОЗУ",
        spec_battery: "Батарея",
        modal_specs_title: "Техникалык мүнөздөмөлөрү"
    }
};

let currentLang = 'ru';

// ===========================================================
//  ULTIMATE DATASET (iPhone 11 Pro - iPhone 17 Pro Max + MacBooks)
// ===========================================================
const products = [
    // --- iPhone 11 Series ---
    {
        id: "iphone-11-pro", type: "iphone", filter: "pro", gradient: "linear-gradient(135deg, #4b5340, #2c3526)",
        ru: { title: "iPhone 11 Pro", tag: "Легендарная классика", desc: "Первый iPhone с тройной камерой и матовым стеклом.", chip: "A13 Bionic", display: "5.8\" Super Retina XDR OLED", storage: "64 ГБ - 512 ГБ", security: "Face ID", battery: "До 18 часов видео", ram: "4 ГБ" },
        kg: { title: "iPhone 11 Pro", tag: "Легендарлуу классика", desc: "Үчтүк камерасы жана күңүрт айнеги бар биринчи iPhone.", chip: "A13 Bionic", display: "5.8\" Super Retina XDR OLED", storage: "64 ГБ - 512 ГБ", security: "Face ID", battery: "18 саатка чейин видео", ram: "4 ГБ" }
    },
    {
        id: "iphone-11-pro-max", type: "iphone", filter: "promax", gradient: "linear-gradient(135deg, #3a3d35, #1f211c)",
        ru: { title: "iPhone 11 Pro Max", tag: "Максимальный размер", desc: "Огромный дисплей и прорывной для своего времени аккумулятор.", chip: "A13 Bionic", display: "6.5\" Super Retina XDR OLED", storage: "64 ГБ - 512 ГБ", security: "Face ID", battery: "До 20 часов видео", ram: "4 ГБ" },
        kg: { title: "iPhone 11 Pro Max", tag: "Максималдуу өлчөм", desc: "Өз заманы үчүн чоң дисплей жана рекорддук батарея.", chip: "A13 Bionic", display: "6.5\" Super Retina XDR OLED", storage: "64 ГБ - 512 ГБ", security: "Face ID", battery: "20 саатка чейин видео", ram: "4 ГБ" }
    },
    // --- iPhone 12 Series ---
    {
        id: "iphone-12-pro", type: "iphone", filter: "pro", gradient: "linear-gradient(135deg, #2b3c46, #1a252c)",
        ru: { title: "iPhone 12 Pro", tag: "Новая эра дизайна", desc: "Возвращение к плоским граням, хирургическая сталь и сканер LiDAR.", chip: "A14 Bionic (5nm)", display: "6.1\" Ceramic Shield OLED", storage: "128 ГБ - 512 ГБ", security: "Face ID (5G)", battery: "До 17 часов видео", ram: "6 ГБ" },
        kg: { title: "iPhone 12 Pro", tag: "Дизайндын жаңы доору", desc: "Түз кырдуу дизайнга кайтуу, хирургиялык болот жана LiDAR сканери.", chip: "A14 Bionic (5нм)", display: "6.1\" Ceramic Shield OLED", storage: "128 ГБ - 512 ГБ", security: "Face ID (5G)", battery: "17 саатка чейин видео", ram: "6 ГБ" }
    },
    {
        id: "iphone-12-pro-max", type: "iphone", filter: "promax", gradient: "linear-gradient(135deg, #dfdcd4, #b4b0a7)",
        ru: { title: "iPhone 12 Pro Max", tag: "Королевский масштаб", desc: "Матричный стабилизатор камеры и огромный шаг в ночной съемке.", chip: "A14 Bionic (5nm)", display: "6.7\" Ceramic Shield OLED", storage: "128 ГБ - 512 ГБ", security: "Face ID (5G)", battery: "До 20 часов видео", ram: "6 ГБ" },
        kg: { title: "iPhone 12 Pro Max", tag: "Падышалык масштаб", desc: "Камеранын matrix стабилизатору жана түнкү тартуудагы чоң секирик.", chip: "A14 Bionic (5нм)", display: "6.7\" Ceramic Shield OLED", storage: "128 ГБ - 512 ГБ", security: "Face ID (5G)", battery: "20 саатка чейин видео", ram: "6 ГБ" }
    },
    // --- iPhone 13 Series ---
    {
        id: "iphone-13-pro", type: "iphone", filter: "pro", gradient: "linear-gradient(135deg, #a7c1d6, #67839b)",
        ru: { title: "iPhone 13 Pro", tag: "Плавность 120 Гц", desc: "Дисплей ProMotion, уменьшенная «челка» и революционное макро-фото.", chip: "A15 Bionic", display: "6.1\" Super Retina XDR ProMotion", storage: "128 ГБ - 1 ТБ", security: "Face ID", battery: "До 22 часов видео", ram: "6 ГБ" },
        kg: { title: "iPhone 13 Pro", tag: "120 Гц жылмакайлык", desc: "ProMotion дисплейи, кичирейтилген «челка» жана революциялык макро-сүрөт.", chip: "A15 Bionic", display: "6.1\" Super Retina XDR ProMotion", storage: "128 ГБ - 1 ТБ", security: "Face ID", battery: "22 саатка чейин видео", ram: "6 ГБ" }
    },
    {
        id: "iphone-13-pro-max", type: "iphone", filter: "promax", gradient: "linear-gradient(135deg, #3c4043, #222426)",
        ru: { title: "iPhone 13 Pro Max", tag: "Монстр автономности", desc: "Невероятное время работы от одного заряда и режим «Кинематограф».", chip: "A15 Bionic", display: "6.7\" Super Retina XDR ProMotion", storage: "128 ГБ - 1 ТБ", security: "Face ID", battery: "До 28 часов видео", ram: "6 ГБ" },
        kg: { title: "iPhone 13 Pro Max", tag: "Автономдуулуктун монстру", desc: "Бир заряддан укмуштуудай узак иштөө убактысы жана «Кинематограф» режими.", chip: "A15 Bionic", display: "6.7\" Super Retina XDR ProMotion", storage: "128 ГБ - 1 ТБ", security: "Face ID", battery: "28 саатка чейин видео", ram: "6 ГБ" }
    },
    // --- iPhone 14 Series ---
    {
        id: "iphone-14-pro", type: "iphone", filter: "pro", gradient: "linear-gradient(135deg, #4b3b4c, #2e2330)",
        ru: { title: "iPhone 14 Pro", tag: "Интерактивный Dynamic Island", desc: "Прощай «челка» — привет новый остров. Камера 48 Мп и Always-On Display.", chip: "A16 Bionic (4nm)", display: "6.1\" Always-On Retina XDR", storage: "128 ГБ - 1 ТБ", security: "Face ID / Satellite SOS", battery: "До 23 часов видео", ram: "6 ГБ" },
        kg: { title: "iPhone 14 Pro", tag: "Интерактивдүү Dynamic Island", desc: "«Челка» менен коштошуу — жаңы арал тосуп алат. 48 Мп камера жана Always-On экраны.", chip: "A16 Bionic (4нм)", display: "6.1\" Always-On Retina XDR", storage: "128 ГБ - 1 ТБ", security: "Face ID / Спутник SOS", battery: "23 саатка чейин видео", ram: "6 ГБ" }
    },
    {
        id: "iphone-14-pro-max", type: "iphone", filter: "promax", gradient: "linear-gradient(135deg, #323135, #19191b)",
        ru: { title: "iPhone 14 Pro Max", tag: "Выбор профессионалов", desc: "Пиковая яркость экрана до 2000 нит и продвинутый экшен-режим стабилизации.", chip: "A16 Bionic (4nm)", display: "6.7\" Always-On Retina XDR", storage: "128 ГБ - 1 ТБ", security: "Face ID / Satellite SOS", battery: "До 29 часов видео", ram: "6 ГБ" },
        kg: { title: "iPhone 14 Pro Max", tag: "Профессионалдардын тандоосу", desc: "Экрандын максималдуу жарыктыгы 2000 нитке чейин жана турукташтыруунун экшен-режими.", chip: "A16 Bionic (4нм)", display: "6.7\" Always-On Retina XDR", storage: "128 ГБ - 1 ТБ", security: "Face ID / Спутник SOS", battery: "29 саатка чейин видео", ram: "6 ГБ" }
    },
    // --- iPhone 15 Series ---
    {
        id: "iphone-15-pro", type: "iphone", filter: "pro", gradient: "linear-gradient(135deg, #b2b0a9, #666560)",
        ru: { title: "iPhone 15 Pro", tag: "Эра Титана и USB-C", desc: "Прочный аэрокосмический титан, настраиваемая кнопка Action и порт Type-C.", chip: "A17 Pro (3nm)", display: "6.1\" Титановый дизайн OLED", storage: "128 ГБ - 1 ТБ", security: "Face ID / USB 3", battery: "До 23 часов видео", ram: "8 ГБ" },
        kg: { title: "iPhone 15 Pro", tag: "Титан жана USB-C доору", desc: "Аерокосмостук бекем титан корпус, ыңгайлаштырылган Action баскычы жана Type-C порту.", chip: "A17 Pro (3нм)", display: "6.1\" Титан дизайны OLED", storage: "128 ГБ - 1 ТБ", security: "Face ID / USB 3", battery: "23 саатка чейин видео", ram: "8 ГБ" }
    },
    {
        id: "iphone-15-pro-max", type: "iphone", filter: "promax", gradient: "linear-gradient(135deg, #b8b3a9, #8e8a81)",
        ru: { title: "iPhone 15 Pro Max", tag: "Оптический зум 5x", desc: "Уникальная тетрапризма для супер-приближения без потери качества.", chip: "A17 Pro (3nm)", display: "6.7\" Титановый дизайн OLED", storage: "256 ГБ - 1 ТБ", security: "Face ID / USB 3", battery: "До 29 часов видео", ram: "8 ГБ" },
        kg: { title: "iPhone 15 Pro Max", tag: "Оптикалык 5x зум", desc: "Сапатын жоготпостон супер-жакындатуу үчүн уникалдуу тетрапризма камерасы.", chip: "A17 Pro (3нм)", display: "6.7\" Титан дизайны OLED", storage: "256 ГБ - 1 ТБ", security: "Face ID / USB 3", battery: "29 саатка чейин видео", ram: "8 ГБ" }
    },
    // --- iPhone 16 Series ---
    {
        id: "iphone-16-pro", type: "iphone", filter: "pro", gradient: "linear-gradient(135deg, #c2b2a2, #8b7d6f)",
        ru: { title: "iPhone 16 Pro", tag: "Управление Камерой", desc: "Новая сенсорная кнопка для фотографов, увеличенный экран 6.3\" и ИИ Apple Intelligence.", chip: "A18 Pro (3nm)", display: "6.3\" Super Retina XDR", storage: "128 ГБ - 1 ТБ", security: "Face ID / Apple Intel.", battery: "До 27 часов видео", ram: "8 ГБ" },
        kg: { title: "iPhone 16 Pro", tag: "Камераны башкаруу", desc: "Сүрөтчүлөр үчүн жаңы сенсордук баскыч, чоңойтулган 6.3\" экран жана Apple Intelligence ИИ.", chip: "A18 Pro (3нм)", display: "6.3\" Super Retina XDR", storage: "128 ГБ - 1 ТБ", security: "Face ID / Apple Intel.", battery: "27 саатка чейин видео", ram: "8 ГБ" }
    },
    {
        id: "iphone-16-pro-max", type: "iphone", filter: "promax", gradient: "linear-gradient(135deg, #232426, #111213)",
        ru: { title: "iPhone 16 Pro Max", tag: "Абсолютный флагман", desc: "Огромный дисплей 6.9\" с рекордно тонкими рамками и невероятная автономность.", chip: "A18 Pro (3nm)", display: "6.9\" Super Retina XDR", storage: "256 ГБ - 1 ТБ", security: "Face ID / 4K 120fps", battery: "До 33 часов видео", ram: "8 ГБ" },
        kg: { title: "iPhone 16 Pro Max", tag: "Абсолюттук флагман", desc: "Рекорддук ичке жээктүү чоң 6.9\" дисплей жана укмуштуудай автономдуулук.", chip: "A18 Pro (3нм)", display: "6.9\" Super Retina XDR", storage: "256 ГБ - 1 ТБ", security: "Face ID / 4K 120fps", battery: "33 саатка чейин видео", ram: "8 ГБ" }
    },
    // --- iPhone 17 Series (Futuristic Concept) ---
    {
        id: "iphone-17-pro", type: "iphone", filter: "pro", gradient: "linear-gradient(135deg, #111111, #333333)",
        ru: { title: "iPhone 17 Pro (Concept)", tag: "Взгляд в будущее", desc: "Ожидаемый чип нового поколения, скрытый под экраном Face ID и ультратонкий корпус.", chip: "A19 Pro (2nm Ultra)", display: "6.3\" Under-Display Face ID", storage: "256 ГБ - 2 ТБ", security: "Жашыруун Face ID", battery: "До 30 часов видео", ram: "12 ГБ" },
        kg: { title: "iPhone 17 Pro (Concept)", tag: "Келечекке көз караш", desc: "Жаңы муундагы чип, экран астындагы жашыруун Face ID жана өтө ичке корпус.", chip: "A19 Pro (2нм Ultra)", display: "6.3\" Under-Display Face ID", storage: "256 ГБ - 2 ТБ", security: "Жашыруун Face ID", battery: "30 саатка чейин видео", ram: "12 ГБ" }
    },
    
    // --- MACBOOKS ---
    {
        id: "macbook-air-13-m3", type: "macbook", filter: "macbook", gradient: "linear-gradient(135deg, #2b303b, #171920)",
        ru: { title: "MacBook Air 13\" M3", tag: "Легкий. Мощный. М3.", desc: "Идеален для учебы и работы. Midnight дизайн.", chip: "M3 (8-core)", display: "13.6\" Liquid Retina", storage: "256GB / 512GB", security: "Touch ID", battery: "До 18 ч", ram: "8GB / 16GB / 24GB" },
        kg: { title: "MacBook Air 13\" M3", tag: "Жеңил. Күчтүү. М3.", desc: "Окуу жана жумуш үчүн идеалдуу. Midnight дизайны.", chip: "M3 (8-core)", display: "13.6\" Liquid Retina", storage: "256GB / 512GB", security: "Touch ID", battery: "18 саатка чейин", ram: "8GB / 16GB / 24GB" }
    },
    {
        id: "macbook-air-15-m3", type: "macbook", filter: "macbook", gradient: "linear-gradient(135deg, #7c7e7f, #404142)",
        ru: { title: "MacBook Air 15\" M3", tag: "Больше места для всего.", desc: "Огромный экран в ультратонком корпусе Space Gray.", chip: "M3 (8-core)", display: "15.3\" Liquid Retina", storage: "256GB / 512GB / 1TB", security: "Touch ID", battery: "До 18 ч", ram: "8GB / 16GB / 24GB" },
        kg: { title: "MacBook Air 15\" M3", tag: "Бардыгы үчүн көбүрөөк орун.", desc: "Өтө ичке Space Gray корпусундагы чоң экран.", chip: "M3 (8-core)", display: "15.3\" Liquid Retina", storage: "256GB / 512GB / 1TB", security: "Touch ID", battery: "18 саатка чейин", ram: "8GB / 16GB / 24GB" }
    },
    {
        id: "macbook-pro-14-m4", type: "macbook", filter: "macbook", gradient: "linear-gradient(135deg, #2a2a2e, #000000)",
        ru: { title: "MacBook Pro 14\" M4", tag: "Суперсила для профи.", desc: "Невероятная мощь M4 Pro и Space Black дизайн.", chip: "M4 / M4 Pro", display: "14.2\" XDR 120Hz", storage: "512GB / 1TB / 2TB", security: "Touch ID", battery: "До 22 ч", ram: "18GB / 36GB" },
        kg: { title: "MacBook Pro 14\" M4", tag: "Профилер үчүн супер күч.", desc: "M4 Pro укмуштуудай күчү жана Space Black дизайны.", chip: "M4 / M4 Pro", display: "14.2\" XDR 120Hz", storage: "512GB / 1TB / 2TB", security: "Touch ID", battery: "22 саатка чейин", ram: "18GB / 36GB" }
    },
    {
        id: "macbook-pro-16-m4", type: "macbook", filter: "macbook", gradient: "linear-gradient(135deg, #e3e4e5, #b8b9ba)",
        ru: { title: "MacBook Pro 16\" M4 Max", tag: "Абсолютный зверь.", desc: "Максимальная производительность для самых сложных задач.", chip: "M4 Max", display: "16.2\" XDR 120Hz", storage: "1TB / 2TB / 8TB", security: "Touch ID", battery: "До 24 ч", ram: "До 128 GB" },
        kg: { title: "MacBook Pro 16\" M4 Max", tag: "Абсолюттук жырткыч.", desc: "Эң татаал тапшырмалар үчүн максималдуу өндүрүмдүүлүк.", chip: "M4 Max", display: "16.2\" XDR 120Hz", storage: "1TB / 2TB / 8TB", security: "Touch ID", battery: "24 саатка чейин", ram: "128 GB чейин" }
    }
];

// ============================================================
//  DEVICE MOCKUP GENERATOR
// ============================================================
function getDeviceMockupHTML(product) {
    if (product.type === 'iphone') {
        return `
            <div class="css-device-iphone">
                <div class="css-device-screen" style="background: ${product.gradient}">
                    <div class="css-device-island"></div>
                </div>
                <div class="css-device-camera"></div>
            </div>
        `;
    } else {
        return `
            <div class="css-device-macbook">
                <div class="css-macbook-screen">
                    <div class="css-macbook-notch"></div>
                    <div class="css-macbook-display" style="background: ${product.gradient}"></div>
                </div>
                <div class="css-macbook-base">
                    <div class="css-macbook-trackpad"></div>
                </div>
            </div>
        `;
    }
}

// ============================================================
//  RENDER CARDS (DUAL GRID SYSTEM)
// ============================================================
function renderCards(filterValue = 'all', searchTerm = '') {
    const iphoneGrid = document.getElementById('iphone-grid');
    const macbookGrid = document.getElementById('macbook-grid');
    const iphonesSection = document.getElementById('iphones');
    const macbooksSection = document.getElementById('macbooks');
    
    if (!iphoneGrid || !macbookGrid) return;
    
    iphoneGrid.innerHTML = '';
    macbookGrid.innerHTML = '';

    const lowerSearch = searchTerm.toLowerCase();
    
    let iphoneCount = 0;
    let macbookCount = 0;

    const filtered = products.filter(p => {
        const matchesFilter = filterValue === 'all' || p.type === filterValue || p.filter === filterValue;
        const langData = p[currentLang];
        const matchesSearch = langData.title.toLowerCase().includes(lowerSearch) ||
            langData.tag.toLowerCase().includes(lowerSearch) ||
            langData.desc.toLowerCase().includes(lowerSearch);
        return matchesFilter && matchesSearch;
    });

    filtered.forEach(p => {
        const langData = p[currentLang];
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-visual">
                ${getDeviceMockupHTML(p)}
            </div>
            <div class="product-info">
                <span class="product-tag">${langData.tag}</span>
                <h3 class="product-title">${langData.title}</h3>
                <p class="product-desc">${langData.desc}</p>
                <button class="view-btn" onclick="openModal('${p.id}')" aria-label="${i18n[currentLang].view_details} ${langData.title}">${i18n[currentLang].view_details}</button>
            </div>
        `;
        
        if (p.type === 'iphone') {
            iphoneGrid.appendChild(card);
            iphoneCount++;
        } else {
            macbookGrid.appendChild(card);
            macbookCount++;
        }
    });
    
    // Hide sections if they have no products
    if(iphonesSection) iphonesSection.style.display = iphoneCount > 0 ? 'block' : 'none';
    if(macbooksSection) macbooksSection.style.display = macbookCount > 0 ? 'block' : 'none';
}

// ============================================================
//  MODAL LOGIC
// ============================================================
function openModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const langData = product[currentLang];
    const labels = i18n[currentLang];
    const modalInner = document.getElementById('modal-inner');

    modalInner.innerHTML = `
        <div class="modal-grid">
            <div class="modal-visual-side">
                ${getDeviceMockupHTML(product)}
            </div>
            <div class="modal-info-side">
                <span class="modal-tag">${langData.tag}</span>
                <h2 class="modal-title">${langData.title}</h2>
                <p class="modal-desc">${langData.desc}</p>
                
                <h3 class="specs-title">${labels.modal_specs_title}</h3>
                <div class="specs-table">
                    <div class="spec-row"><strong>${labels.spec_chip}:</strong> <span>${langData.chip}</span></div>
                    <div class="spec-row"><strong>${labels.spec_display}:</strong> <span>${langData.display}</span></div>
                    <div class="spec-row"><strong>${labels.spec_storage}:</strong> <span>${langData.storage}</span></div>
                    <div class="spec-row"><strong>${labels.spec_security}:</strong> <span>${langData.security}</span></div>
                    <div class="spec-row"><strong>${labels.spec_ram}:</strong> <span>${langData.ram}</span></div>
                    <div class="spec-row"><strong>${labels.spec_battery}:</strong> <span>${langData.battery}</span></div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('modal-overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modal-overlay').classList.remove('active');
    document.body.style.overflow = '';
}

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
});

// ESC Key to close modal
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// ============================================================
//  I18N LANGUAGE SWITCHER
// ============================================================
function updateI18n() {
    const dict = i18n[currentLang];

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (dict[key]) {
            el.innerHTML = dict[key];
        }
    });

    // Update search placeholder
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.placeholder = dict.search_placeholder;
    }

    // Rerender products with new language
    const activeFilterBtn = document.querySelector('.filter-btn.active');
    const activeFilter = activeFilterBtn ? activeFilterBtn.dataset.filter : 'all';
    renderCards(activeFilter, searchInput ? searchInput.value : '');
}

document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentLang = e.target.dataset.lang;
        updateI18n();
    });
});

// ============================================================
//  SEARCH & FILTER EVENTS
// ============================================================
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const activeFilterBtn = document.querySelector('.filter-btn.active');
        const activeFilter = activeFilterBtn ? activeFilterBtn.dataset.filter : 'all';
        renderCards(activeFilter, e.target.value);
    });
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderCards(e.target.dataset.filter, searchInput ? searchInput.value : '');
    });
});

// Sticky Nav Shadow
window.addEventListener('scroll', () => {
    const nav = document.getElementById('nav');
    if (nav) {
        nav.style.boxShadow = window.scrollY > 10 ? '0 1px 20px rgba(0,0,0,.08)' : 'none';
    }
}, { passive: true });

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    updateI18n();
});