// Shared UI interactions for Sri Balaji Weigh Bridge website

document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIconOpen = document.getElementById("menu-icon-open");
  const menuIconClose = document.getElementById("menu-icon-close");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!isExpanded));
      mobileMenu.classList.toggle("hidden");
      if (menuIconOpen && menuIconClose) {
        menuIconOpen.classList.toggle("hidden");
        menuIconClose.classList.toggle("hidden");
      }
    });
  }

  // Contact form handling (on contact.html)
  const contactForm = document.getElementById("contact-form");
  const formSuccess = document.getElementById("form-success");
  const formError = document.getElementById("form-error");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = contactForm.querySelector("#name")?.value.trim() || "";
      const phone = contactForm.querySelector("#phone")?.value.trim() || "";
      const email = contactForm.querySelector("#email")?.value.trim() || "";
      const message = contactForm.querySelector("#message")?.value.trim() || "";

      if (formError) formError.classList.add("hidden");
      if (formSuccess) formSuccess.classList.add("hidden");

      if (!name || !phone || !message) {
        if (formError) {
          formError.textContent = "Please fill in your name, phone number, and message.";
          formError.classList.remove("hidden");
        }
        return;
      }

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (formError) {
          formError.textContent = "Please enter a valid email address.";
          formError.classList.remove("hidden");
        }
        return;
      }

      if (formSuccess) {
        formSuccess.classList.remove("hidden");
      }
      contactForm.reset();
    });
  }
});
