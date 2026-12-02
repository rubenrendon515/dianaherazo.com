// js/main.js
const isSubPage = window.location.pathname.includes('/pages/');

const basePath = isSubPage ? '../' : '';

// Función para inicializar el menú móvil
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (menuToggle && mainNav) {
        // Remover event listener previo si existe para evitar duplicados
        const newMenuToggle = menuToggle.cloneNode(true);
        menuToggle.parentNode.replaceChild(newMenuToggle, menuToggle);
        
        newMenuToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            mainNav.classList.toggle('active');
            
            // Cambiar ícono del menú
            const icon = newMenuToggle.querySelector('i');
            if (icon) {
                if (mainNav.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
        
        // Cerrar menú al hacer clic en un enlace
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                const icon = newMenuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
        
        // Cerrar menú al hacer clic fuera
        document.addEventListener('click', (e) => {
            if (!mainNav.contains(e.target) && !newMenuToggle.contains(e.target)) {
                if (mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                    const icon = newMenuToggle.querySelector('i');
                    if (icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            }
        });
    }
}

// Función para marcar el enlace activo en la navegación
function setActiveNavLink() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.main-nav a');
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath) {
            // Para la página de inicio
            if (currentPath === '/' || currentPath === '/index.html' || 
                (currentPath.includes('/pages/') && linkPath === '../index.html')) {
                if (linkPath === 'index.html' || linkPath === '../index.html') {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            }
            // Para otras páginas
            else if (currentPath.includes(linkPath.replace('../', '').replace('./', ''))) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        }
    });
}

// Cargar Header
fetch(basePath + 'components/header.html')
    .then(res => {
        if (!res.ok) throw new Error('Error loading header');
        return res.text();
    })
    .then(data => {
        document.body.insertAdjacentHTML('afterbegin', data);
        
        // Inicializar funcionalidades después de que el header esté cargado
        initMobileMenu();
        setActiveNavLink();
    })
    .catch(error => {
        console.error('Error loading header:', error);
    });

// Cargar Footer
fetch(basePath + 'components/footer.html')
    .then(res => {
        if (!res.ok) throw new Error('Error loading footer');
        return res.text();
    })
    .then(data => {
        document.body.insertAdjacentHTML('beforeend', data);
    })
    .catch(error => {
        console.error('Error loading footer:', error);
    });