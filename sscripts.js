document.addEventListener("DOMContentLoaded", function () {
    const items = document.querySelectorAll(".sub-category-item");

    items.forEach(item => {
        item.addEventListener("mouseover", function () {
            this.classList.add("hovered");
        });

        item.addEventListener("mouseout", function () {
            this.classList.remove("hovered");
        });
    });
});
