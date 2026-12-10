// script.js - Animación intensificada vinculada progresivamente al scroll

document.addEventListener('DOMContentLoaded', () => {
  // Selecciona todas las tarjetas animables
  const animatedElements = document.querySelectorAll('.slide-from-right, .slide-from-left');
  
  if (animatedElements.length === 0) return;

  const updateScrollAnimations = () => {
    const windowHeight = window.innerHeight;

    animatedElements.forEach(element => {
      const rect = element.getBoundingClientRect();

      // Puntos de referencia vertical en pantalla
      const startPoint = windowHeight * 1.05; // Comienza un poco antes de entrar a la vista
      const endPoint = windowHeight * 0.35;   // Alcanza el 100% de posición/opacidad más arriba

      // Calcula el progreso de la animación (0.0 a 1.0)
      let progress = (startPoint - rect.top) / (startPoint - endPoint);
      progress = Math.max(0, Math.min(1, progress));

      // Intensificamos la distancia del desplazamiento a 300px
      const isFromLeft = element.classList.contains('slide-from-left');
      const initialOffset = isFromLeft ? -300 : 300;

      // Desplazamiento dinámico interpolado
      const translateX = (1 - progress) * initialOffset;
      const opacity = progress;

      // Aplicar las propiedades de transformación y opacidad
      element.style.transform = `translateX(${translateX}px)`;
      element.style.opacity = opacity;
    });
  };

  // Escuchar eventos de scroll y resize
  window.addEventListener('scroll', updateScrollAnimations, { passive: true });
  window.addEventListener('resize', updateScrollAnimations);

  // Ejecución inicial por si ya están visibles al cargar la página
  updateScrollAnimations();
});