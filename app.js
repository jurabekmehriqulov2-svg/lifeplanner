// LIFEPLANNER — Main App

const LIFEPLANNER = {
  language: localStorage.getItem("lp_language") || "uz",
  theme: localStorage.getItem("lp_theme") || "dark",

  init() {
    document.documentElement.dataset.theme = this.theme;

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./service-worker.js")
        .catch(error => console.error("SW:", error));
    }
  },

  navigate(page) {
    window.location.href = page;
  },

  setTheme(theme) {
    this.theme = theme;
    localStorage.setItem("lp_theme", theme);
    document.documentElement.dataset.theme = theme;
  },

  setLanguage(language) {
    this.language = language;
    localStorage.setItem("lp_language", language);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  LIFEPLANNER.init();
});
