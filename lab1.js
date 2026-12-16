
const clothingProducts = [
    { name: "THE CLASSIC CHARM", description: "Elegant Everyday Wear", price: 499, image: "Assets/67704.jpg", category: "clothing" },
    { name: "THE SOFT MUSE", description: "Minimal Chic Top", price: 999, image: "Assets/67748.jpg", category: "clothing" },
    { name: "THE ROMANTIC", description: "Floral Summer Dress", price: 399, image: "Assets/67795.jpg", category: "clothing" },
    { name: "THE CITY GIRL", description: "Modern Casual Wear", price: 999, image: "Assets/cg.jpg", category: "clothing" },
    { name: "THE OLD MONEY", description: "Classic Luxury Shirt", price: 1599, image: "Assets/67797.jpg", category: "clothing" },
    { name: "THE COQUETTE", description: "Feminine Lace Top", price: 899, image: "Assets/67752.jpg", category: "clothing" },
    { name: "THE DARK FEMME", description: "Statement Evening Dress", price: 699, image: "Assets/df.jpg", category: "clothing" },
    { name: "THE GLAMOUR EDIT", description: "Premium Party Wear", price: 1799, image: "Assets/67753.jpg", category: "clothing" },
    { name: "THE GLAMOUR EDIT", description: "Striped T-Shirts", price: 250, image: "Assets/cloth.jpg", category: "clothing" }
];

const accessoryProducts = [
    { name: "THE GOLDEN GLOW", description: "Minimal Gold Necklace", price: 499, image: "Assets/67733.jpg", category: "accessories" },
    { name: "THE BEIBER EARRINGS", description: "Classic Diamond Earrings", price: 399, image: "Assets/67735.jpg", category: "accessories" },
    { name: "THE CITY CARRY", description: "Everyday Chic Handbag", price: 999, image: "Assets/67793.jpg", category: "accessories" },
    { name: "THE DAINTY TOUCH", description: "Delicate Charm Bracelet", price: 349, image: "Assets/67734.jpg", category: "accessories" },
    { name: "THE SUN KISS", description: "Classic Frame Sunglasses", price: 599, image: "Assets/67738.jpg", category: "accessories" },
    { name: "THE SOFT FINISH", description: "Chic Hair Clip Set", price: 249, image: "Assets/67794.jpg", category: "accessories" },
    { name: "THE STATEMENT", description: "Golden Statement Ring", price: 299, image: "Assets/67732.jpg", category: "accessories" },
    { name: "THE SILK TOUCH", description: "Printed Style Scarf", price: 699, image: "Assets/67737.jpg", category: "accessories" },
    { name: "THE GLAMOUR EDIT", description: "Premium Bangles", price: 299, image: "Assets/Bang.jpg", category: "accessories" }
];

let cartCount = Number(localStorage.getItem("sirensCartCount")) || 0;

function showGreeting() {
    const greetingElement = document.getElementById("greeting");
    const hour = new Date().getHours();

    let greeting = "A little elegance, every day";

    if (hour < 12) {
        greeting = "Good morning — discover your next favourite.";
    } else if (hour < 17) {
        greeting = "Good afternoon — find your signature style.";
    } else {
        greeting = "Good evening — make every entrance unforgettable.";
    }

    if (greetingElement) {
        greetingElement.textContent = greeting;
    }
}

function setFooterYear() {
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

function createProductCard(product, index) {
    const article = document.createElement("article");
    article.className = "product-card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name + " — " + product.description;
    image.loading = "lazy";

    const title = document.createElement("h3");
    title.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description;

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = "₹" + product.price.toLocaleString("en-IN");

    const button = document.createElement("button");
    button.className = "add-to-cart";
    button.type = "button";
    button.textContent = "ADD TO CART";

    button.dataset.productName = product.name;
    button.dataset.productIndex = String(index);

    button.addEventListener("click", function () {
        addToCart(product.name);
    });

    article.append(image, title, description, price, button);

    return article;
}

function renderProducts(products, containerId) {
    const container = document.getElementById(containerId);

    if (!container) return;

    container.replaceChildren();

    products.forEach(function (product, index) {
        container.appendChild(createProductCard(product, index));
    });
}

function updateCartDisplay() {
    const countElement = document.getElementById("cartCount");

    if (countElement) {
        countElement.textContent = String(cartCount);
    }
}

function addToCart(productName) {
    const confirmed = window.confirm(
        "Add " + productName + " to your THE SIRENS cart?"
    );

    if (!confirmed) return;

    cartCount++;

    localStorage.setItem("sirensCartCount", String(cartCount));

    updateCartDisplay();

    const message = document.getElementById("cartMessage");

    if (message) {
        message.textContent = productName + " added to your cart.";
    }
}

function setupThemeToggle() {
    const themeButton = document.getElementById("themeToggle");

    if (!themeButton) return;

    const savedTheme = localStorage.getItem("sirensTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    }

    updateThemeButton();

    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark");

        const theme = document.body.classList.contains("dark")
            ? "dark"
            : "light";

        localStorage.setItem("sirensTheme", theme);

        updateThemeButton();
    });
}

function updateThemeButton() {
    const themeButton = document.getElementById("themeToggle");

    if (!themeButton) return;

    const isDark = document.body.classList.contains("dark");

    themeButton.textContent = isDark ? "☀" : "☾";

    themeButton.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
    );
}

function setupBackToTop() {
    const backButton = document.getElementById("backToTop");

    if (!backButton) return;

    window.addEventListener("scroll", function () {
        backButton.classList.toggle(
            "visible",
            window.scrollY > 300
        );
    });

    backButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

function setupEnquiryForm() {
    const form = document.getElementById("enquiryForm");

    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("customerName");
        const email = document.getElementById("customerEmail");
        const message = document.getElementById("customerMessage");

        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const messageError = document.getElementById("messageError");

        const status = document.getElementById("formStatus");

        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        status.textContent = "";

        let isValid = true;

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name.value.trim().length < 3) {
            nameError.textContent = "Please enter at least 3 characters for your name.";
            isValid = false;
        }

        if (!emailPattern.test(email.value.trim())) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        if (message.value.trim().length < 10) {
            messageError.textContent = "Please enter a message with at least 10 characters.";
            isValid = false;
        }

        if (!isValid) {
            status.textContent = "Please correct the highlighted fields.";
            return;
        }

        status.textContent =
            "Thank you, " + name.value.trim() +
            "! Your enquiry has been validated.";

        form.reset();
    });
}

function setupExternalLinkConfirmation() {
    document.querySelectorAll(
        'a[target="_blank"], a[href^="mailto:"]'
    ).forEach(function (link) {
        link.addEventListener("click", function (event) {
            const destination = link.getAttribute("href") || "";

            if (destination.includes("YOUR_EMAIL")) {
                event.preventDefault();

                alert(
                    "Please replace YOUR_EMAIL@example.com in the HTML with your real email address."
                );

                return;
            }

            const confirmed = window.confirm(
                "You are leaving THE SIRENS website. Continue?"
            );

            if (!confirmed) {
                event.preventDefault();
            }
        });
    });
}

function setupMobileMenu() {
    const menuButton = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (!menuButton || !navLinks) return;

    menuButton.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", String(isOpen));

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation");
        });
    });
}

function setupMusicToggle() {
    const musicButton = document.getElementById("musicToggle");
    const musicPanel = document.getElementById("musicPanel");
    const closeButton = document.getElementById("musicClose");

    if (!musicButton || !musicPanel) return;

    function setMusicPanel(open) {
        musicPanel.hidden = !open;

        musicButton.setAttribute("aria-expanded", String(open));

        musicButton.setAttribute(
            "aria-label",
            open ? "Close music player" : "Open music player"
        );
    }

    musicButton.addEventListener("click", function () {
        setMusicPanel(musicPanel.hidden);
    });

    if (closeButton) {
        closeButton.addEventListener("click", function () {
            setMusicPanel(false);
        });
    }

    document.addEventListener("click", function (event) {
        if (
            !musicPanel.hidden &&
            !musicPanel.contains(event.target) &&
            !musicButton.contains(event.target)
        ) {
            setMusicPanel(false);
        }
    });
}

function setupLabTaskInteractions() {
    const welcomeButton = document.getElementById("welcomeBtn");
    const promptButton = document.getElementById("stylePromptBtn");

    if (welcomeButton) {
        welcomeButton.addEventListener("click", function () {
            alert(
                "Welcome to THE SIRENS — Born to Bewitch. Make every entrance unforgettable."
            );
        });
    }

    if (promptButton) {
        promptButton.addEventListener("click", function () {
            const visitorName = window.prompt("What should we call you?");

            if (visitorName === null) return;

            const cleanName = visitorName.trim();

            if (!cleanName) {
                alert("Please enter a name to personalise your style edit.");
                return;
            }

            const message = document.getElementById("cartMessage");

            if (message) {
                message.textContent =
                    "Welcome, " + cleanName +
                    " — your THE SIRENS style edit is ready to explore.";
            }

            alert("Lovely to meet you, " + cleanName + "!");
        });
    }
}

document.addEventListener("DOMContentLoaded", function () {
    showGreeting();
    setFooterYear();

    renderProducts(clothingProducts, "clothingProducts");
    renderProducts(accessoryProducts, "accessoryProducts");

    updateCartDisplay();

    setupThemeToggle();
    setupBackToTop();
    setupEnquiryForm();
    setupExternalLinkConfirmation();
    setupMobileMenu();
    setupMusicToggle();
    setupLabTaskInteractions();

    if (window.AOS) {
        window.AOS.init({
            duration: 700,
            once: true,
            offset: 70
        });
    }
});

  function playFashionVideo(button) {
    button.innerHTML = `
        <iframe
            src="https://www.youtube-nocookie.com/embed/jNTGTLwRocI?start=36&autoplay=1"
            title="Sirens Fashion Film"
            allow="autoplay; encrypted-media"
            picture-in-picture"
            allowfullscreen>
        </iframe>
    `;
}

