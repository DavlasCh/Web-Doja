/**
 * DOJA S.A.S - Main JavaScript
 * Scripts separados del HTML principal
 */

// ===== FUNCIONES PARA CLIENTES =====

// Función para animar los clicks en los logos de clientes
function animateClick(element) {
  // Guardar el estado original
  const originalTransform = element.style.transform;

  // Aplicar animación de click
  element.style.transform = "scale(0.95)";
  element.style.transition = "transform 0.15s ease";

  setTimeout(() => {
    element.style.transform = originalTransform || "scale(1)";
  }, 150);

  // Agregar efecto de ripple
  createRippleEffect(element);
}

// Función para crear efecto ripple
function createRippleEffect(element) {
  const ripple = document.createElement("div");
  const container = element.querySelector(".client-logo-container");
  const rect = container.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);

  ripple.style.width = ripple.style.height = size + "px";
  ripple.style.left = rect.width / 2 - size / 2 + "px";
  ripple.style.top = rect.height / 2 - size / 2 + "px";
  ripple.style.position = "absolute";
  ripple.style.borderRadius = "50%";
  ripple.style.background = "rgba(44, 90, 160, 0.3)";
  ripple.style.transform = "scale(0)";
  ripple.style.animation = "ripple 0.6s linear";
  ripple.style.pointerEvents = "none";

  container.style.position = "relative";
  container.appendChild(ripple);

  setTimeout(() => {
    ripple.remove();
  }, 600);
}

// CSS para la animación ripple
function addRippleCSS() {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
  `;
  document.head.appendChild(style);
}

// Función para manejar la carga de imágenes con lazy loading
function initImageLoading() {
  const images = document.querySelectorAll(".client-logo");
  const containers = document.querySelectorAll(".client-logo-container");

  // Agregar clase loading a los contenedores
  containers.forEach((container) => {
    container.classList.add("loading");
  });

  images.forEach((img, index) => {
    const container = containers[index];

    // Función cuando la imagen se carga
    img.onload = function () {
      container.classList.remove("loading");
      img.classList.add("loaded");
    };

    // Función si hay error al cargar
    img.onerror = function () {
      container.classList.remove("loading");
      // Crear imagen placeholder
      createPlaceholder(container, img);
    };

    // Si la imagen ya está cargada (cache)
    if (img.complete) {
      container.classList.remove("loading");
      img.classList.add("loaded");
    }
  });
}

// Función para crear placeholder si falla la imagen
function createPlaceholder(container, img) {
  const placeholder = document.createElement("div");
  placeholder.style.cssText = `
    width: 60%;
    height: 60%;
    background: linear-gradient(135deg, #e0e0e0, #f0f0f0);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #999;
    font-size: 0.8rem;
    text-align: center;
    font-weight: 500;
  `;
  placeholder.innerHTML =
    '<i class="fas fa-building" style="font-size: 1.5rem;"></i>';

  img.style.display = "none";
  container.appendChild(placeholder);
}

// Función para optimizar imágenes
function optimizeImages() {
  const images = document.querySelectorAll(".client-logo");

  images.forEach((img) => {
    img.addEventListener("load", function () {
      // Si la imagen es muy grande, aplicar estilos adicionales
      if (this.naturalWidth > 300 || this.naturalHeight > 300) {
        this.style.maxWidth = "80%";
        this.style.maxHeight = "80%";
      }
    });
  });
}

// Función para intersection observer mejorado
function initAdvancedScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const element = entry.target;

        // Animación específica para elementos de clientes
        if (element.classList.contains("client-item")) {
          const delay =
            Array.from(element.parentNode.children).indexOf(element) * 100;
          setTimeout(() => {
            element.style.opacity = "1";
            element.style.transform = "translateY(0) scale(1)";
          }, delay);
        } else {
          element.classList.add("animated");
        }
      }
    });
  }, observerOptions);

  // Aplicar a todos los elementos animables
  document
    .querySelectorAll(".animate-on-scroll, .client-item")
    .forEach((el) => {
      if (el.classList.contains("client-item")) {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px) scale(0.8)";
        el.style.transition =
          "all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
      }
      observer.observe(el);
    });
}

// Función para precargar imágenes críticas
function preloadCriticalImages() {
  const criticalImages = [
    "images/Chevron.jpg",
    "images/Biomax.jpg",
    "images/Terpel.jpg",
    "images/Primax.jpg",
    "images/Cencosud.jpg",
  ];

  criticalImages.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

// Función para agregar efecto de brillo en hover
function addShineEffect() {
  const style = document.createElement("style");
  style.textContent = `
    .client-logo-container {
        position: relative;
        overflow: hidden;
    }
    
    .client-logo-container::before {
        content: '';
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: linear-gradient(
            45deg,
            transparent 30%, 
            rgba(255, 255, 255, 0.3) 50%, 
            transparent 70%
        );
        transform: translateX(-100%) translateY(-100%) rotate(45deg);
        transition: transform 0.6s ease;
    }
    
    .client-item:hover .client-logo-container::before {
        transform: translateX(100%) translateY(100%) rotate(45deg);
    }
  `;
  document.head.appendChild(style);
}

// ===== FUNCIONES GENERALES =====

// Animación al hacer scroll
function animateOnScroll() {
  const elements = document.querySelectorAll(".animate-on-scroll");

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add("animated");
    }
  });
}

// Smooth scrolling para los links del navbar
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}

// Navbar activo según la sección
function initNavbarActiveState() {
  window.addEventListener("scroll", function () {
    let current = "";
    const sections = document.querySelectorAll("section[id]");

    sections.forEach((section) => {
      const sectionTop = section.getBoundingClientRect().top;
      if (sectionTop <= 100) {
        current = section.getAttribute("id");
      }
    });

    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  });
}

// Efectos hover para service cards
function initServiceCardEffects() {
  document.querySelectorAll(".service-card").forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px)";
      this.style.transition = "transform 0.3s ease";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
    });
  });
}

// Efectos para iconos de servicios
function initServiceIconEffects() {
  document.querySelectorAll(".service-icon").forEach((icon) => {
    icon.addEventListener("mouseenter", function () {
      const iconElement = this.querySelector("i");
      if (iconElement) {
        iconElement.style.transform = "rotate(360deg)";
        iconElement.style.transition = "transform 0.6s ease";
      }
    });

    icon.addEventListener("mouseleave", function () {
      const iconElement = this.querySelector("i");
      if (iconElement) {
        iconElement.style.transform = "rotate(0deg)";
      }
    });
  });
}

// Preloader simple
function initPreloader() {
  window.addEventListener("load", function () {
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 0.5s ease";
    setTimeout(() => {
      document.body.style.opacity = "1";
    }, 100);
  });
}

// ===== FUNCIONES ESPECÍFICAS PARA PÁGINA DE SERVICIOS =====

// Función para manejar la navegación directa a pestañas desde URL
function initServicesTabNavigation() {
  // Solo ejecutar si estamos en la página de servicios
  if (!window.location.pathname.includes('servicios.html')) {
    return;
  }

  // Verificar si hay un hash en la URL para abrir una pestaña específica
  const hash = window.location.hash;
  if (hash) {
    const tabId = hash.substring(1); // Remover el #
    const tabButton = document.getElementById(tabId + '-tab');
    const tabContent = document.getElementById(tabId);
    
    if (tabButton && tabContent) {
      // Remover clase active de todas las pestañas
      document.querySelectorAll('.nav-link[data-bs-toggle="pill"]').forEach(tab => {
        tab.classList.remove('active');
      });
      document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.remove('show', 'active');
      });
      
      // Activar la pestaña específica
      tabButton.classList.add('active');
      tabContent.classList.add('show', 'active');
      
      // Hacer scroll suave a la sección
      setTimeout(() => {
        tabContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }
  
  // Manejar clicks en pestañas para actualizar URL
  document.querySelectorAll('[data-bs-toggle="pill"]').forEach(tab => {
    tab.addEventListener('shown.bs.tab', function (e) {
      const targetId = e.target.getAttribute('data-bs-target').substring(1);
      window.history.replaceState(null, null, '#' + targetId);
    });
  });
}

// Animación de entrada para las tarjetas de servicios
function initServiceCardsAnimation() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Aplicar animación a las tarjetas de servicios
  document.querySelectorAll('.service-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
  });
}

// ===== INICIALIZACIÓN =====

// Inicialización cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", function () {
  // Agregar CSS para efectos
  addRippleCSS();
  addShineEffect();

  // Precargar imágenes críticas
  preloadCriticalImages();

  // Inicializar carga de imágenes
  initImageLoading();

  // Optimizar imágenes
  optimizeImages();

  // Inicializar animaciones
  initAdvancedScrollAnimations();

  // Inicializar smooth scrolling
  initSmoothScrolling();

  // Inicializar estado activo del navbar
  initNavbarActiveState();

  // Inicializar efectos de service cards
  initServiceCardEffects();

  // Inicializar efectos de iconos
  initServiceIconEffects();

  // Inicializar navegación de pestañas (solo para servicios)
  initServicesTabNavigation();

  // Inicializar animación de service cards
  initServiceCardsAnimation();

  // Animación inicial
  animateOnScroll();
});

// Event listeners adicionales
window.addEventListener("scroll", animateOnScroll);

// Inicializar preloader
initPreloader();

// ===== UTILIDADES EXPORTADAS =====

// Objeto global con utilidades
window.DOJAUtils = {
  animateClick: animateClick,
  animateOnScroll: animateOnScroll,
  initImageLoading: initImageLoading,
  initSmoothScrolling: initSmoothScrolling,
  initNavbarActiveState: initNavbarActiveState
};