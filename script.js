document.addEventListener("DOMContentLoaded", () => {
    // 1. Sticky Navbar
    const navbar = document.getElementById("navbar");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // Menu Mobile Responsivo
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-xmark');
        } else {
            icon.classList.replace('fa-xmark', 'fa-bars');
        }
    });

    // Fecha o menu ao clicar em qualquer link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            if (icon) icon.classList.replace('fa-xmark', 'fa-bars');
        });
    });
        // Fecha o menu automaticamente quando o usuário clicar em qualquer link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) icon.classList.replace('fa-xmark', 'fa-bars');
            });
        });
    }

    // 3. Animação de Contadores (Intersection Observer)
    const counters = document.querySelectorAll(".counter");
    const speed = 200;

    const animateCounters = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute("data-target");
                    const count = +counter.innerText.replace(/\D/g, '');
                    const inc = target / speed;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc).toLocaleString('pt-BR');
                        setTimeout(updateCount, 10);
                    } else {
                        counter.innerText = target.toLocaleString('pt-BR') + (counter.parentElement.innerText.includes('%') ? '%' : '');
                    }
                };
                updateCount();
                observer.unobserve(counter);
            }
        });
    };

    const counterObserver = new IntersectionObserver(animateCounters, { threshold: 0.5 });
    counters.forEach(counter => counterObserver.observe(counter));

    // 4. Slider Antes/Depois
    const slider = document.getElementById("compare-slider");
    const foregroundImg = document.getElementById("foreground-img");
    
    if (slider && foregroundImg) {
        slider.addEventListener("input", (e) => {
            const sliderPos = e.target.value;
            foregroundImg.style.width = `${sliderPos}%`;
        });
    }

    // 5. Lógica do Modal de Planos
    const modal = document.getElementById("modal-aluguel");
    const openBtns = document.querySelectorAll(".open-modal");
    const closeBtn = document.querySelector(".close-modal");
    const spanPlano = document.getElementById("plano-escolhido");

    if (openBtns && modal) {
        openBtns.forEach(btn => {
            btn.addEventListener("click", (e) => {
                const plano = e.target.getAttribute("data-plan");
                if (spanPlano) spanPlano.innerText = plano;
                modal.style.display = "flex";
            });
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

    const rentalForm = document.getElementById('rental-form');
    if (rentalForm) {
        rentalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Solicitação enviada com sucesso! A equipe EcoClean entrará em contato.');
            modal.style.display = "none";
        });
    }

    // 6. Filtros da Galeria
    const filterBtns = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.getAttribute("data-filter");

            galleryItems.forEach(item => {
                if (filter === "all" || item.getAttribute("data-category") === filter) {
                    item.style.display = "flex";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });
});