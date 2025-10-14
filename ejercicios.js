/* === VISOR DE IMÁGENES EN PANTALLA COMPLETA === */
document.addEventListener("DOMContentLoaded", () => {
  const imagenes = document.querySelectorAll(".ej-img");

  // Crear overlay (solo una vez)
  const overlay = document.createElement("div");
  overlay.classList.add("img-overlay");
  overlay.innerHTML = `
    <img src="" alt="Imagen ampliada" class="img-grande">
    <button class="cerrar-overlay">✕</button>
  `;
  document.body.appendChild(overlay);

  const imgGrande = overlay.querySelector(".img-grande");
  const btnCerrar = overlay.querySelector(".cerrar-overlay");

  // Abrir imagen en overlay
  imagenes.forEach(img => {
    img.addEventListener("click", () => {
      imgGrande.src = img.src;
      overlay.classList.add("activo");
    });
  });

  // Cerrar overlay
  btnCerrar.addEventListener("click", () => {
    overlay.classList.remove("activo");
  });

  // Cerrar también al hacer clic fuera de la imagen
  overlay.addEventListener("click", e => {
    if (e.target === overlay) overlay.classList.remove("activo");
  });

  // Permitir salir con tecla ESC
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") overlay.classList.remove("activo");
  });
});

/* === EJERCICIO 10: Saludo con botón === */
document.addEventListener("DOMContentLoaded", () => {
  const btnSaludo = document.getElementById("btnSaludo");
  if (btnSaludo) {
    btnSaludo.addEventListener("click", () => {
      alert("Hola, bienvenido al curso práctico de JavaScript 😊");
    });
  }
});
