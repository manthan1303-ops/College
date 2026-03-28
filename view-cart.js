// view-cart.js

document.addEventListener('DOMContentLoaded', function() {
    const cartTable = document.getElementById('cart');
    const totalPriceElement = document.getElementById('total-price');
    const proceedToOrderButton = document.getElementById('proceed-to-order');

    loadCart();

    function loadCart() {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cartTable.innerHTML = '';
        let totalPrice = 0;

        cart.forEach((product, index) => {
            const row = document.createElement('tr');

            const itemCell = document.createElement('td');
            itemCell.innerText = product.title;

            const priceCell = document.createElement('td');
            priceCell.innerText = product.price;

            const quantityCell = document.createElement('td');
             const quantitySelect = document.createElement('select');
            quantitySelect.classList.add('quantity-selector');
            quantitySelect.addEventListener('change', () => updateQuantity(index, quantitySelect.value));
            for (let i = 0; i <= 10; i++) {
                const option = document.createElement('option');
                option.value = i;
                option.innerText = i;
                if (i === product.quantity) {
                    option.selected = true;
                }
                quantitySelect.appendChild(option);
            }
            quantityCell.appendChild(quantitySelect);

            const totalCell = document.createElement('td');
            const productTotalPrice = parseFloat(product.price.replace('$', '')) * product.quantity;
            totalCell.innerText = `$${productTotalPrice.toFixed(2)}`;

            const removeCell = document.createElement('td');
            const removeButton = document.createElement('button');
            removeButton.innerText = 'Remove';
            removeButton.addEventListener('click', () => removeFromCart(index));
            removeCell.appendChild(removeButton);

            row.appendChild(itemCell);
            row.appendChild(priceCell);
            row.appendChild(quantityCell);
            row.appendChild(totalCell);
            row.appendChild(removeCell);

            cartTable.appendChild(row);

            totalPrice += productTotalPrice;
        });

        totalPriceElement.innerText = totalPrice.toFixed(2);
    }

    function updateQuantity(index, newQuantity) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart[index].quantity = parseInt(newQuantity);
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
    }

    function removeFromCart(index) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
    }

    proceedToOrderButton.addEventListener('click', function() {
        // Handle the proceed to order action here
        
    });
});