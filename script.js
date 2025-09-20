const navSlide = () => {
  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".nav-links");
  const navLinks = document.querySelectorAll(".nav-links li");

  burger.addEventListener("click", () => {
    // Toggle Nav
    nav.classList.toggle("nav-active");

    // Animate Links
    navLinks.forEach((link, index) => {
      if (link.style.animation) {
        link.style.animation = "";
      } else {
        link.style.animation = `navLinkFade 0.5s ease forwards ${
          index / 7 + 0.5
        }s`;
      }
    });

    // Burger Animation
    burger.classList.toggle("toggle");
  });
};

navSlide();

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

// Form submission
document
  .getElementById("contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    // Here you would typically handle the form submission, e.g., send it to a server.
    // For this example, we'll just show an alert.
    alert("Thank you for your message! We will get back to you soon.");
    this.reset();
  });

// Language switching
const languageButton = document.getElementById("language-button");
const languageDropdown = document.getElementById("language-dropdown");

const setLanguage = (lang) => {
  const elements = document.querySelectorAll("[data-key]");
  elements.forEach((element) => {
    const key = element.getAttribute("data-key");
    if (element.hasAttribute("placeholder")) {
      element.setAttribute("placeholder", translations[lang][key]);
    } else {
      element.innerHTML = translations[lang][key];
    }
  });
  languageButton.textContent = lang === "en" ? "English" : "Español";
  localStorage.setItem("language", lang);
};

languageDropdown.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    const lang = e.target.getAttribute("data-lang");
    setLanguage(lang);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("language") || "en";
  setLanguage(savedLang);
});
