/* Task 2: accessible Light/Dark mode controller shared by every page. */
(function () {
  "use strict";

  var root = document.documentElement;
  var toggle = document.querySelector("[data-theme-toggle]");
  var storageKey = "yuvaguru-theme";
  var storedTheme = null;

  try {
    storedTheme = window.localStorage.getItem(storageKey);
  } catch (error) {
    // The site still works when storage is unavailable or blocked.
  }

  var initialTheme = storedTheme === "dark" || storedTheme === "light"
    ? storedTheme
    : (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  function updateToggle(theme) {
    if (!toggle) return;
    var isDark = theme === "dark";
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    toggle.textContent = isDark ? "Light mode" : "Dark mode";
  }

  function setTheme(theme, savePreference) {
    root.setAttribute("data-theme", theme);
    updateToggle(theme);
    if (savePreference) {
      try {
        window.localStorage.setItem(storageKey, theme);
      } catch (error) {
        // Theme switching remains available for the current page.
      }
    }
  }

  setTheme(initialTheme, false);

  if (toggle) {
    toggle.addEventListener("click", function () {
      var nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      setTheme(nextTheme, true);
    });
  }
})();
