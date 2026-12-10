const languageButton = document.getElementById("lang");
let currentLanguage = "en";
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-es]").forEach((element) => {
    element.innerHTML = element.dataset[language];
  });
  languageButton.textContent = language === "en" ? "ES" : "EN";
}
languageButton.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "es" : "en");
});
