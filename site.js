document.addEventListener("DOMContentLoaded", () => {
    const typingText = document.getElementById("typing-text");

    if (!typingText) {
        console.error("Typing element was not found.");
        return;
    }

    const titles = [        
        "IT Professional",
        "Aspiring Cloud Engineer",
        "Infrastructure Technician",
    ];

    let titleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentTitle = titles[titleIndex];

        if (deleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingText.textContent = currentTitle.substring(0, characterIndex);

        let typingSpeed = deleting ? 50 : 100;

        if (!deleting && characterIndex === currentTitle.length) {
            deleting = true;
            typingSpeed = 1500;
        } else if (deleting && characterIndex === 0) {
            deleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            typingSpeed = 500;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    typeEffect();
    
    // Mobile navigation menu
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    // Close the menu after selecting a navigation link
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

});
