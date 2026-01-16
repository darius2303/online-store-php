document.addEventListener('DOMContentLoaded', () => {
    const filter = document.getElementById('category-filter');
    const searchInput = document.getElementById('search-input');
    const products = document.querySelectorAll('.product-item');
    const addToCartButtons = document.querySelectorAll('.product-item button');

    function getUrlParameter(name) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(name);
    }

    function filterProductsByCategory(category) {
        products.forEach((product) => {
            if (category === 'all' || product.getAttribute('data-category') === category) {
                product.style.display = 'block';
            } else {
                product.style.display = 'none';
            }
        });
    }

    function search() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedCategory = filter.value;

        products.forEach((item) => {
            const itemName = item.querySelector('h3').textContent.toLowerCase();
            const itemBrand = item.querySelector('h5').textContent.toLowerCase();
            const itemCategory = item.getAttribute('data-category');

            if (
                (selectedCategory === 'all' || itemCategory === selectedCategory) &&
                (itemName.includes(searchTerm) || itemBrand.includes(searchTerm))
            ) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    }

    function addToCart(product) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const productIndex = cart.findIndex(item => item.id === product.id);

        if (productIndex > -1) {
            cart[productIndex].quantity += 1;
        } else {
            product.quantity = 1;
            cart.push(product);
        }

        localStorage.setItem('cart', JSON.stringify(cart));
    }

    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const productItem = event.target.closest('.product-item');
            const product = {
                id: productItem.id,
                name: productItem.querySelector('h3').textContent,
                brand: productItem.querySelector('h5').textContent,
                price: parseFloat(productItem.querySelector('p').textContent.replace(' Ron', '')),
                image: productItem.querySelector('img').src
            };
            addToCart(product);
    
            const notification = document.createElement('div');
            notification.classList.add('notification');
            notification.textContent = `${product.name} has been added to your cart.`;
    
            document.body.appendChild(notification);
    
            setTimeout(() => {
                notification.remove();
            }, 3000); 
        });
    });
    

    const categoryFromUrl = getUrlParameter('category');
    const searchFromUrl = getUrlParameter('search');

    if (categoryFromUrl) {
        filter.value = categoryFromUrl;
    }

    if (searchFromUrl) {
        searchInput.value = searchFromUrl;
    }

    filter.addEventListener('change', () => {
        search();
    });

    searchInput.addEventListener('keyup', () => {
        search();
    });

    filterProductsByCategory(categoryFromUrl || filter.value);
    search();
});
