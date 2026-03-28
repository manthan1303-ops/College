document.addEventListener("DOMContentLoaded", function() {
    const addToCartButton = document.querySelector('.add-to-cart-button');
    const buyNowButton = document.querySelector('.buy-now-button');

    addToCartButton.addEventListener('click', function() {
        
        // Here, you would typically send the item to your cart handling logic
        // For example, using AJAX to update the cart on the server or in local storage
        window.location.href = 'view-cart.html'; // Redirect to cart page
    });

    buyNowButton.addEventListener('click', function() {
        window.location.href = 'buynow.html'; // Redirect to buy now page
    });
});
