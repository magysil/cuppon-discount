/**
 * Desafio_Cuppon - Scripts de Interactividad
 * 
 * Este archivo implementa:
 * 1. Validación nativa del formulario utilizando clases de Bootstrap 5.
 * 2. Visualización de un modal de confirmación dinámico al registrarse exitosamente.
 * 3. Cierre automático del menú colapsable (Navbar) en teléfonos al seleccionar una sección.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // === 1. Validación y Envío del Formulario de Suscripción ===
  const couponForm = document.getElementById('couponForm');
  const subscriptionModalEl = document.getElementById('subscriptionModal');

  if (couponForm && subscriptionModalEl) {
    const subsModal = new bootstrap.Modal(subscriptionModalEl);

    couponForm.addEventListener('submit', (event) => {
      // Prevenir recarga del formulario por defecto
      event.preventDefault();
      event.stopPropagation();

      if (couponForm.checkValidity()) {
        // Obtener valores del usuario
        const userName = document.getElementById('nombre').value.trim();
        const userEmail = document.getElementById('email').value.trim();

        // Rellenar placeholders del modal
        const modalName = document.getElementById('subsUserName');
        const modalEmail = document.getElementById('subsUserEmail');

        if (modalName) modalName.textContent = userName;
        if (modalEmail) modalEmail.textContent = userEmail;

        // Mostrar modal de confirmación
        subsModal.show();

        // Limpiar formulario y resetear estados
        couponForm.reset();
        couponForm.classList.remove('was-validated');
      } else {
        // Mostrar mensajes de error de validación
        couponForm.classList.add('was-validated');
      }
    }, false);
  }

  // === 2. Cierre Automático del Navbar Colapsable en Móviles ===
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navbarCollapseEl = document.getElementById('navbarNav');

  if (navbarCollapseEl && navLinks.length > 0) {
    const collapseInstance = bootstrap.Collapse.getOrCreateInstance(navbarCollapseEl, {
      toggle: false
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        // Colapsar si el menú está abierto en pantallas pequeñas
        if (navbarCollapseEl.classList.contains('show')) {
          collapseInstance.hide();
        }
      });
    });
  }
});
