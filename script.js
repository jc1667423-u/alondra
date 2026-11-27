/**
 * Cambia entre las pestañas: 'inicio', 'mapa', 'prevencion', 'contacto'
 */
function switchTab(tabId) {
  // Actualizar botones del menú de navegación
  const navButtons = document.querySelectorAll('.nav-btn');
  navButtons.forEach((btn) => {
    if (btn.getAttribute('data-tab') === tabId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Mostrar la sección activa y ocultar las demás
  const sections = document.querySelectorAll('.tab-section');
  sections.forEach((sec) => {
    if (sec.id === `tab-${tabId}`) {
      sec.classList.add('active');
    } else {
      sec.classList.remove('active');
    }
  });

  // Subir suavemente al inicio de la página al cambiar de pestaña
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Manejo del formulario de contacto en la pestaña Contacto
 */
function handleContactSubmit(event) {
  event.preventDefault();
  const nameInput = document.getElementById('contact-name');
  const messageInput = document.getElementById('contact-message');
  const feedback = document.getElementById('form-feedback');

  const name = nameInput.value.trim();
  if (name) {
    feedback.textContent = `¡Gracias, ${name}! Tu mensaje ha sido enviado con éxito.`;
    nameInput.value = '';
    messageInput.value = '';

    setTimeout(() => {
      feedback.textContent = '';
    }, 5000);
  }
}
