document.addEventListener("DOMContentLoaded", function () {
  const langButtons = document.querySelectorAll(".lang-btn");
  const defaultLang = "es";
  let currentLang = defaultLang;

  // SOLUCIÓN: Solo ocultar elementos con clase EXACTA lang-es o lang-en
  function hideAllLanguages() {
    // Selector específico en lugar de general
    document.querySelectorAll(".lang-es, .lang-en").forEach((el) => {
      el.style.display = "none";
    });
  }

  function showLanguage(lang) {
    // Mostrar solo elementos del idioma seleccionado
    document.querySelectorAll(`.lang-${lang}`).forEach((el) => {
      el.style.display = "block";
    });

    // Actualizar título de la página
    document.title =
      lang === "es"
        ? "Política de Privacidad - Humbugs"
        : "Privacy Policy - Humbugs";
  }

  function setActiveLanguage(lang) {
    currentLang = lang;
    hideAllLanguages();
    showLanguage(lang);

    // Actualizar estado de botones
    langButtons.forEach((btn) => {
      if (btn.getAttribute("data-lang") === lang) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    localStorage.setItem("humbugs-lang-preference", lang);
  }

  // Configurar eventos de clic
  langButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const lang = this.getAttribute("data-lang");
      setActiveLanguage(lang);
    });
  });

  // Inicializar con idioma guardado o predeterminado
  const savedLang = localStorage.getItem("humbugs-lang-preference");
  setActiveLanguage(savedLang || defaultLang);
});
