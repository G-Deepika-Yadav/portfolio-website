const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const year = document.querySelector("[data-year]");
const profilePhoto = document.querySelector("[data-profile-photo]");
const profileFallback = document.querySelector("[data-profile-fallback]");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-label", "Open menu");
    }
  });
}

if (profilePhoto && profileFallback) {
  const showPhoto = () => {
    profilePhoto.classList.remove("is-hidden");
    profileFallback.classList.add("is-hidden");
  };

  const showFallback = () => {
    profilePhoto.classList.add("is-hidden");
    profileFallback.classList.remove("is-hidden");
  };

  if (profilePhoto.complete && profilePhoto.naturalWidth > 0) {
    showPhoto();
  }

  profilePhoto.addEventListener("load", () => {
    showPhoto();
  });

  profilePhoto.addEventListener("error", () => {
    showFallback();
  });
}

window.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
