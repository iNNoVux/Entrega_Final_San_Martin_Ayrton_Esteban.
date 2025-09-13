
document.addEventListener("DOMContentLoaded", () => {
  const checkbox = document.getElementById("nav-toggle");
  const nav = document.querySelector(".main-nav");
  const label = document.querySelector(".nav-toggle-label");

  if (checkbox && nav) {
  
    checkbox.addEventListener("change", () => {
      nav.classList.toggle("open", checkbox.checked);
    });

    nav.addEventListener("click", (e) => {
      if (e.target.tagName === 'A' && checkbox.checked) {
        checkbox.checked = false;
        nav.classList.remove("open");
      }
    });
  }


  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", (e) => {
      const nombre = document.getElementById("nombre");
      const email = document.getElementById("email");
      const mensaje = document.getElementById("mensaje");
      let ok = true;

      const removeErrors = () => {
        form.querySelectorAll(".error-msg").forEach(n => n.remove());
      };
      removeErrors();

      if (!nombre.value.trim()) {
        const span = document.createElement("div");
        span.className = "error-msg";
        span.style.color = "#b91c1c";
        span.style.fontSize = "0.9rem";
        span.textContent = "Por favor ingresa tu nombre.";
        nombre.after(span);
        ok = false;
      }
      if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        const span = document.createElement("div");
        span.className = "error-msg";
        span.style.color = "#b91c1c";
        span.style.fontSize = "0.9rem";
        span.textContent = "Por favor ingresa un email válido.";
        email.after(span);
        ok = false;
      }
      if (!mensaje.value.trim()) {
        const span = document.createElement("div");
        span.className = "error-msg";
        span.style.color = "#b91c1c";
        span.style.fontSize = "0.9rem";
        span.textContent = "Por favor deja un mensaje.";
        mensaje.after(span);
        ok = false;
      }

      if (!ok) {
        e.preventDefault();
        
        const firstError = form.querySelector(".error-msg");
        if (firstError) {
          firstError.previousElementSibling.focus();
        }
      } else {
        
      }
    });
  }
});