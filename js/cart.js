document.addEventListener('DOMContentLoaded', () => {
    const cartItemsContainer = document.querySelector('.cart-items');
    const totalPriceElement = document.querySelector('.total-price');

    function renderCart() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        cartItemsContainer.innerHTML = '';
        let totalPrice = 0;

        cart.forEach(product => {
            const productElement = document.createElement('div');
            productElement.classList.add('cart-item');
            productElement.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="cart-item-info">
                    <h3>${product.name}</h3>
                    <h5>${product.brand}</h5>
                    <p>${product.price} Ron</p>
                </div>
                <div class="cart-item-quantity">
                    <input type="number" value="${product.quantity}" min="1">
                </div>
                <div class="cart-item-remove">&times;</div>
            `;
            cartItemsContainer.appendChild(productElement);

            totalPrice += product.price * product.quantity;

            productElement.querySelector('input').addEventListener('change', (event) => {
                product.quantity = parseInt(event.target.value);
                localStorage.setItem('cart', JSON.stringify(cart));
                renderCart();
            });

            productElement.querySelector('.cart-item-remove').addEventListener('click', () => {
                const index = cart.findIndex(item => item.id === product.id);
                cart.splice(index, 1);
                localStorage.setItem('cart', JSON.stringify(cart));
                renderCart();
            });
        });

        totalPriceElement.textContent = `${totalPrice} Ron`;
    }

    renderCart();

    document.querySelector('.checkout-btn').addEventListener('click', () => {
        localStorage.removeItem('cart');
        renderCart();
    });
});
