// Ключ для хранения корзины
const CART_STORAGE_KEY = 'whyly_cart';

// Класс корзины
class Cart {
    constructor() {
        console.log('Инициализация корзины');
        this.items = this.loadCart();
        this.updateHeaderCount();
    }

    // Загрузка из localStorage
    loadCart() {
        try {
            const savedCart = localStorage.getItem(CART_STORAGE_KEY);
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (e) {
            console.error('Ошибка загрузки корзины:', e);
            return [];
        }
    }

    // Сохранение в localStorage
    saveCart() {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items));
            this.updateHeaderCount();
        } catch (e) {
            console.error('Ошибка сохранения корзины:', e);
        }
    }

    // Добавление товара
    addItem(product) {
        console.log('Добавление товара в корзину:', product);
        
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                ...product,
                quantity: 1
            });
        }
        
        this.saveCart();
        this.showNotification(`"${product.title}" добавлен в корзину`);
        
        // Обновляем страницу корзины, если открыта
        if (window.location.pathname.includes('cart.html') && typeof displayCart === 'function') {
            displayCart();
        }
    }

    // Удаление товара
    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        
        // Обновляем страницу корзины
        if (window.location.pathname.includes('cart.html') && typeof displayCart === 'function') {
            displayCart();
        }
    }

    // Изменение количества
    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.saveCart();
            }
        }
        
        // Обновляем страницу корзины
        if (window.location.pathname.includes('cart.html') && typeof displayCart === 'function') {
            displayCart();
        }
    }

    // Очистка корзины
    clearCart() {
        this.items = [];
        this.saveCart();
        
        // Обновляем страницу корзины
        if (window.location.pathname.includes('cart.html') && typeof displayCart === 'function') {
            displayCart();
        }
    }

    // Общее количество товаров
    getTotalItems() {
        return this.items.reduce((sum, item) => sum + item.quantity, 0);
    }

    // Общая стоимость
    getTotalPrice() {
        const price = this.items.reduce((sum, item) => {
            const itemPrice = parseInt(item.price.replace(/\s/g, '').replace('₽', ''));
            return sum + (itemPrice * item.quantity);
        }, 0);
        
        return price.toLocaleString('ru-RU') + ' ₽';
    }

    // Обновление счетчика в шапке
    updateHeaderCount() {
        const counters = document.querySelectorAll('#cart-count-header');
        const totalItems = this.getTotalItems();
        
        counters.forEach(counter => {
            if (counter) {
                counter.textContent = totalItems;
            }
        });
    }

    // Уведомление
    showNotification(message) {
        let notification = document.querySelector('.cart-notification');
        
        if (!notification) {
            notification = document.createElement('div');
            notification.className = 'cart-notification';
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, #333, #666);
                color: white;
                padding: 15px 25px;
                border-radius: 8px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                z-index: 1000;
                animation: slideIn 0.3s ease;
                font-weight: 500;
            `;
            document.body.appendChild(notification);
        }
        
        notification.textContent = message;
        notification.style.display = 'block';
        
        setTimeout(() => {
            notification.style.display = 'none';
        }, 2000);
    }
}

// Создаем глобальный экземпляр корзины
window.cart = new Cart();
console.log('Корзина создана:', window.cart);