// Функция отображения корзины
function displayCart() {
    console.log('Отображение корзины');
    const container = document.getElementById('cart-container');
    if (!container) {
        console.error('Контейнер корзины не найден');
        return;
    }

    if (!window.cart) {
        console.error('Корзина не инициализирована');
        container.innerHTML = '<div class="cart-empty">Ошибка загрузки корзины</div>';
        return;
    }

    if (window.cart.items.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <p class="cart-empty-text">🛒 Ваша корзина пуста</p>
                <a href="catalog.html" class="continue-shopping-btn">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Перейти в каталог
                </a>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="cart-items">
            ${window.cart.items.map((item, index) => `
                <div class="cart-item" data-id="${item.id}" style="animation-delay: ${index * 0.1}s">
                    <div class="cart-item-image-wrapper">
                        <img src="${item.image}" alt="${item.title}" class="cart-item-image"
                             onerror="this.onerror=null; this.src='https://dummyimage.com/100x100/cccccc/ffffff&text=' + encodeURIComponent('${item.title}')">
                    </div>
                    <div class="cart-item-info">
                        <h3 class="cart-item-title">${item.title}</h3>
                        <div class="cart-item-price">${item.price}</div>
                    </div>
                    <div class="cart-item-quantity-wrapper">
                        <button class="quantity-btn minus" onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M3 8H13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                            </svg>
                        </button>
                        <span class="quantity-number">${item.quantity}</span>
                        <button class="quantity-btn plus" onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M8 3V13M3 8H13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                            </svg>
                        </button>
                    </div>
                    <button class="remove-item-btn" onclick="removeFromCart(${item.id})" title="Удалить товар">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                            <path d="M3 6H15M6 6V15H12V6M7 3H11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                            <path d="M7 9V12M11 9V12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </button>
                </div>
            `).join('')}
        </div>
        
        <div class="cart-summary">
            <div class="cart-total-wrapper">
                <span class="cart-total-label">Итого:</span>
                <span class="cart-total-amount">${window.cart.getTotalPrice()}</span>
            </div>
            
            <div class="cart-actions">
                <button class="clear-cart-btn" onclick="clearCart()">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M3 6H15M6 6V15H12V6M7 3H11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                    Очистить корзину
                </button>
                <button class="checkout-btn" onclick="checkout()">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M15 9V15H3V9M12 5L9 2M9 2L6 5M9 2V11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                    Оформить заказ
                </button>
            </div>
        </div>
        
        <div class="cart-footer">
            <p class="free-shipping">🚚 Бесплатная доставка при заказе от 50 000 ₽</p>
        </div>
    `;
}

// Обновление количества
window.updateCartItemQuantity = function(productId, newQuantity) {
    if (window.cart) {
        window.cart.updateQuantity(productId, newQuantity);
    }
};

// Удаление товара
window.removeFromCart = function(productId) {
    if (window.cart) {
        window.cart.removeItem(productId);
    }
};

// Очистка корзины
window.clearCart = function() {
    if (confirm('Вы уверены, что хотите очистить корзину?')) {
        if (window.cart) {
            window.cart.clearCart();
        }
    }
};

// Оформление заказа
window.checkout = function() {
    // Создаем модальное окно оформления заказа
    const modal = document.createElement('div');
    modal.className = 'checkout-modal';
    modal.innerHTML = `
        <div class="checkout-overlay"></div>
        <div class="checkout-content">
            <button class="checkout-close">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
            </button>
            <h2 class="checkout-title">Оформление заказа</h2>
            <form class="checkout-form" id="checkoutForm">
                <div class="form-group">
                    <label for="name">Ваше имя</label>
                    <input type="text" id="name" placeholder="Введите ваше имя" required>
                </div>
                <div class="form-group">
                    <label for="phone">Телефон</label>
                    <input type="tel" id="phone" placeholder="+7 (___) ___-__-__" required>
                </div>
                <div class="form-group">
                    <label for="address">Адрес доставки</label>
                    <input type="text" id="address" placeholder="Город, улица, дом, квартира" required>
                </div>
                <div class="form-group">
                    <label for="comment">Комментарий к заказу</label>
                    <textarea id="comment" rows="3" placeholder="Дополнительная информация"></textarea>
                </div>
                <div class="order-summary">
                    <span>Сумма заказа:</span>
                    <span class="order-total">${window.cart.getTotalPrice()}</span>
                </div>
                <button type="submit" class="submit-order-btn">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M15 9V15H3V9M12 5L9 2M9 2L6 5M9 2V11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                    Подтвердить заказ
                </button>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Анимация появления
    setTimeout(() => modal.classList.add('show'), 10);
    
    // Закрытие модального окна
    const closeModal = () => {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    };
    
    modal.querySelector('.checkout-close').onclick = closeModal;
    modal.querySelector('.checkout-overlay').onclick = closeModal;
    
    // Обработка отправки формы
    modal.querySelector('#checkoutForm').onsubmit = (e) => {
        e.preventDefault();
        
        // Создаем уведомление об успешном заказе
        const successModal = document.createElement('div');
        successModal.className = 'success-modal';
        successModal.innerHTML = `
            <div class="success-overlay"></div>
            <div class="success-content">
                <div class="success-icon">
                    <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                        <circle cx="30" cy="30" r="25" stroke="#4CAF50" stroke-width="2"/>
                        <path d="M20 30L27 37L40 23" stroke="#4CAF50" stroke-width="3" stroke-linecap="round"/>
                    </svg>
                </div>
                <h3>Заказ оформлен!</h3>
                <p>Спасибо за покупку! Наш менеджер свяжется с вами в ближайшее время.</p>
                <button class="success-btn" onclick="window.location.href='catalog.html'">
                    Продолжить покупки
                </button>
            </div>
        `;
        
        document.body.appendChild(successModal);
        setTimeout(() => successModal.classList.add('show'), 10);
        
        // Очищаем корзину
        window.cart.clearCart();
        
        // Закрываем модальное окно оформления
        closeModal();
        
        // Закрытие модального окна успеха
        setTimeout(() => {
            successModal.classList.remove('show');
            setTimeout(() => successModal.remove(), 300);
        }, 3000);
    };
};

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    console.log('Страница корзины загружена');
    displayCart();
});