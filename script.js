document.addEventListener("DOMContentLoaded", function() {

    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });

    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuItems = document.querySelectorAll(".menu-item");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const filter = button.getAttribute("data-filter");

            menuItems.forEach(item => {
                const category = item.getAttribute("data-category");
                item.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
                item.style.opacity = '0';
                item.style.transform = 'scale(0.95)';

                setTimeout(() => {
                    if (filter === "all" || category === filter) {
                        item.style.display = "block";
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.display = "none";
                    }
                }, 300);
            });
        });
    });

    const contactForm = document.getElementById("contact-form");
    const formMessage = document.getElementById("form-message");
    const submitButton = contactForm.querySelector("button[type='submit']");
    const originalButtonText = submitButton.innerHTML;

    if (contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();
            
            submitButton.innerHTML = `<i class="fas fa-check"></i> Enviado!`;
            submitButton.style.backgroundColor = "#28a745";

            const name = this.elements["name"].value;
            formMessage.style.color = "#28a745";
            formMessage.textContent = `Obrigado, ${name}! Sua mensagem foi enviada com sucesso.`;
            
            setTimeout(() => {
                contactForm.reset();
                formMessage.textContent = "";
                submitButton.innerHTML = originalButtonText;
                submitButton.style.backgroundColor = "var(--primary-color)";
            }, 5000);
        });
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    const elementsToReveal = document.querySelectorAll('.reveal');
    elementsToReveal.forEach((el) => observer.observe(el));

});