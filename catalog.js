// Массив товаров с вашими изображениями - исправленные пути
const products = [
    {
        id: 1,
        title: 'Диван NASTAN',
        description: 'Современный диван с высокими ножками из массива ясеня. Идеально подойдет для современного интерьера.',
        dimensions: '190 x 85 x 75 см',
        price: '49 990 ₽',
        category: 'divan',
        image: './images/Диван NASTAN.jpg'
    },
    {
        id: 2,
        title: 'Кресло ASKESTA',
        description: 'Уютное кресло в скандинавском стиле с подушкой из овечьей шерсти. Идеально для чтения.',
        dimensions: '75 x 80 x 70 см',
        price: '24 990 ₽',
        category: 'kreslo',
        image: './images/Кресло ASKESTA.jpg'
    },
    {
        id: 3,
        title: 'Кресло VILORA',
        description: 'Элегантное кресло с мягкой обивкой и удобной спинкой. Прекрасно дополнит любой интерьер.',
        dimensions: '70 x 75 x 85 см',
        price: '22 990 ₽',
        category: 'kreslo',
        image: './images/Кресло VILORA.jpg'
    },
    {
        id: 4,
        title: 'Кровать TATRAN',
        description: 'Двуспальная кровать с мягким изголовьем и ортопедическим основанием. Максимальный комфорт для сна.',
        dimensions: '160 x 200 x 90 см',
        price: '59 990 ₽',
        category: 'krovat',
        image: './images/Кровать TATRAN.jpg'
    },
    {
        id: 5,
        title: 'Стол MENU',
        description: 'Стильный обеденный стол из массива дерева с уникальной текстурой. Прослужит десятилетиями.',
        dimensions: '180 x 90 x 75 см',
        price: '45 990 ₽',
        category: 'stol',
        image: './images/Стол MENU.jpg'
    },
    {
        id: 6,
        title: 'Стол NORMAN',
        description: 'Компактный письменный стол с ящиками. Идеальное решение для рабочего кабинета.',
        dimensions: '120 x 60 x 75 см',
        price: '29 990 ₽',
        category: 'stol',
        image: './images/Стол NORMAN.jpg'
    }
];

// Текущая категория для фильтрации
let currentCategory = 'all';

// Загрузка товаров на страницу
function loadProducts(category = 'all') {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);

    if (filteredProducts.length === 0) {
        grid.innerHTML = `
            <div class="no-products">
                <p>В этой категории пока нет товаров</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-id="${product.id}" data-category="${product.category}">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.title}" class="product-image" 
                     onerror="this.onerror=null; this.src='https://via.placeholder.com/300x300?text=' + encodeURIComponent('${product.title}')">
                <div class="product-overlay">
                    <button class="quick-view-btn" onclick="event.stopPropagation(); quickView(${product.id})">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M2.5 10C2.5 10 5.5 4 10 4C14.5 4 17.5 10 17.5 10C17.5 10 14.5 16 10 16C5.5 16 2.5 10 2.5 10Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M10 12.5C11.3807 12.5 12.5 11.3807 12.5 10C12.5 8.61929 11.3807 7.5 10 7.5C8.61929 7.5 7.5 8.61929 7.5 10C7.5 11.3807 8.61929 12.5 10 12.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        Быстрый просмотр
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-dimensions">📏 ${product.dimensions}</p>
                <div class="product-price">${product.price}</div>
                <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCartFromCatalog(${product.id})">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M7 18C7.55228 18 8 17.5523 8 17C8 16.4477 7.55228 16 7 16C6.44772 16 6 16.4477 6 17C6 17.5523 6.44772 18 7 18Z" fill="currentColor"/>
                        <path d="M15 18C15.5523 18 16 17.5523 16 17C16 16.4477 15.5523 16 15 16C14.4477 16 14 16.4477 14 17C14 17.5523 14.4477 18 15 18Z" fill="currentColor"/>
                        <path d="M3 4H4.5L6.5 13H15L17 6H5.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>В корзину</span>
                </button>
            </div>
        </div>
    `).join('');
}

// Функция быстрого просмотра
window.quickView = function(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const modal = document.createElement('div');
        modal.className = 'quick-view-modal';
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <button class="modal-close">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </button>
                <div class="modal-grid">
                    <div class="modal-image-container">
                        <img src="${product.image}" alt="${product.title}" class="modal-image"
                             onerror="this.onerror=null; this.src='https://via.placeholder.com/500x500?text=' + encodeURIComponent('${product.title}')">
                    </div>
                    <div class="modal-details">
                        <h2 class="modal-title">${product.title}</h2>
                        <p class="modal-description">${product.description}</p>
                        <p class="modal-dimensions">📏 ${product.dimensions}</p>
                        <div class="modal-price">${product.price}</div>
                        <button class="modal-add-btn" onclick="addToCartFromCatalog(${product.id})">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M7 18C7.55228 18 8 17.5523 8 17C8 16.4477 7.55228 16 7 16C6.44772 16 6 16.4477 6 17C6 17.5523 6.44772 18 7 18Z" fill="currentColor"/>
                                <path d="M15 18C15.5523 18 16 17.5523 16 17C16 16.4477 15.5523 16 15 16C14.4477 16 14 16.4477 14 17C14 17.5523 14.4477 18 15 18Z" fill="currentColor"/>
                                <path d="M3 4H4.5L6.5 13H15L17 6H5.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            <span>Добавить в корзину</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        setTimeout(() => modal.classList.add('show'), 10);
        
        const closeModal = () => {
            modal.classList.remove('show');
            setTimeout(() => modal.remove(), 300);
        };
        
        modal.querySelector('.modal-close').onclick = closeModal;
        modal.querySelector('.modal-overlay').onclick = closeModal;
    }
};

// Функция добавления в корзину
window.addToCartFromCatalog = function(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        if (window.cart) {
            window.cart.addItem(product);
        }
        
        const button = event.target.closest('button');
        if (button) {
            button.classList.add('added');
            
            const notification = document.createElement('div');
            notification.className = 'add-notification';
            notification.textContent = '✓ Товар добавлен в корзину';
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.classList.add('show');
            }, 10);
            
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 300);
            }, 2000);
            
            setTimeout(() => button.classList.remove('added'), 1000);
        }
    }
};

// Настройка фильтров
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.dataset.filter;
            currentCategory = category;
            
            const grid = document.getElementById('products-grid');
            grid.style.opacity = '0';
            grid.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                loadProducts(category);
                grid.style.opacity = '1';
                grid.style.transform = 'translateY(0)';
            }, 300);
        });
    });
}

// Загружаем товары при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    setupFilters();
});