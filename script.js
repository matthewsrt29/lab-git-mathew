// Función para manejar el envío del formulario de contacto
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener valores del formulario
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value.trim();
            
            // Validación básica
            if (!name || !email || !subject || !message) {
                alert('Por favor completa todos los campos obligatorios.');
                return;
            }
            
            // Validación de email
            if (!isValidEmail(email)) {
                alert('Por favor ingresa un email válido.');
                return;
            }
            
            // Simular envío del formulario
            showSuccessMessage();
            contactForm.reset();
        });
    }
    
    // Agregamos interactividad a los botones CTA
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            window.location.href = 'programs.html';
        });
    });
    
    // Interactividad a botones "Más Información"
    const moreBtns = document.querySelectorAll('.more-btn');
    moreBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const programName = this.closest('.program-card').querySelector('h3').textContent;
            alert('Más información sobre: ' + programName + '\n\nPróximamente detalles completos del programa.');
        });
    });
    
    // Sistema de filtros para cursos
    const filterBtns = document.querySelectorAll('.filter-btn');
    const courseCards = document.querySelectorAll('.course-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover clase active de todos los botones
            filterBtns.forEach(b => b.classList.remove('active'));
            // Agregar clase active al botón seleccionado
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Filtrar tarjetas de cursos
            courseCards.forEach(card => {
                if (filterValue === 'all') {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeIn 0.3s ease-in';
                } else {
                    const cardCategory = card.getAttribute('data-category');
                    if (cardCategory === filterValue) {
                        card.classList.remove('hidden');
                        card.style.animation = 'fadeIn 0.3s ease-in';
                    } else {
                        card.classList.add('hidden');
                    }
                }
            });
        });
    });
    
    // Interactividad a botones "Inscribirse"
    const enrollBtns = document.querySelectorAll('.enroll-btn');
    enrollBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const courseName = this.closest('.course-card').querySelector('h3').textContent;
            alert('¡Excelente elección! Te has inscrito en:\n\n' + courseName + '\n\nProximamente recibirás un correo de confirmación.');
        });
    });
});


// Función para validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Función para mostrar mensaje de éxito
function showSuccessMessage() {
    const message = document.createElement('div');
    message.textContent = '✓ ¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.';
    message.style.cssText = `
        background-color: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        margin-bottom: 20px;
        font-weight: bold;
        animation: slideDown 0.3s ease-in-out;
    `;
    
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.parentElement.insertBefore(message, contactForm);
        
        // Remover mensaje después de 5 segundos
        setTimeout(() => {
            message.style.animation = 'slideUp 0.3s ease-in-out';
            setTimeout(() => message.remove(), 300);
        }, 5000);
    }
}

// Agregar estilos de animación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            transform: translateY(-20px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideUp {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(-20px);
            opacity: 0;
        }
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Función para suavizar el desplazamiento de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Marcar el enlace de navegación activo basado en la página actual
function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Ejecutar al cargar la página
updateActiveNavLink();

// Agregar efecto de scroll suave
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('header');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});
