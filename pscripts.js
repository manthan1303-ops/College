document.addEventListener("DOMContentLoaded", function() {
    const addToCartButton = document.querySelector('.add-to-cart');

    addToCartButton.addEventListener('click', function() {
        this.classList.add('clicked');
        setTimeout(() => this.classList.remove('clicked'), 500);
        
    });
});
