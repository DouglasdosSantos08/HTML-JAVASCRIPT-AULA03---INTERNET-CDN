let html = document.documentElement;

let btnDark = document.getElementById("toggleBtn");

let stored = localStorage.getItem("theme");

let preferDark =
  window.matchMedia &&
  window.matchMedia("(prefers-color-shceme: dark)").matches;

function applyTheme(theme) {
  if (theme === "dark") {
    html.classList.add("dark");
    btnDark.innerText = "Alterar Tema ☀️";
  } else {
    html.classList.remove("dark");
    btnDark.innerText = "Alterar Tema 🌙";
  }
}

if (stored === "dark" || stored === "light") {
  applyTheme(stored);
} else {
  applyTheme(preferDark ? "dark" : "light");
}

btnDark.addEventListener("click", () => {
  let isNowDark = html.classList.toggle("dark");
  const theme = isNowDark ? "dark" : "light";
  localStorage.setItem("theme", theme);
  applyTheme(theme);
});

function dark() {
  let isNowDark = html.classList.toggle("dark");
  const theme = isNowDark ? "dark" : "light";
  localStorage.setItem("theme", theme);
  applyTheme(theme);
}
