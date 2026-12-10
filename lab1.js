

function scrollClothing(direction) {
    const carousel = document.getElementById("clothingCarousel");
    if (!carousel) return;

    const card = carousel.querySelector(".product-card");
    if (!card) return;

    const gap = 22;
    const scrollAmount = card.offsetWidth + gap;

    carousel.scrollBy({
        left: direction * scrollAmount,
        behavior: "smooth"
    });
}

function scrollAccessories(direction) {
    const carousel = document.getElementById("accessoriesCarousel");
    if (!carousel) return;

    const card = carousel.querySelector(".product-card");
    if (!card) return;

    const gap = 22;
    const scrollAmount = card.offsetWidth + gap;

    carousel.scrollBy({
        left: direction * scrollAmount,
        behavior: "smooth"
    });
}
