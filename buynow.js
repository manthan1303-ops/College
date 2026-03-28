document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById('shippingForm');

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        alert('Order placed successfully!');
        // Handle form submission, e.g., send the data to your server
        window.location.href = 'view-cart.html'; // Change to your actual cart page URL
    });
});
