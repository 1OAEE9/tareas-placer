let tiempoTareas = 0;
let tiempoRecompensas = 0;

const screens = document.querySelectorAll(".screen");
const navButtons = document.querySelectorAll(".nav-btn");
const sectionTitle = document.getElementById("section-title");
const homeText = document.getElementById("home-text");

function updateHomeMessage() {
  if (tiempoTareas >= tiempoRecompensas * 2) {
    homeText.textContent = "DISFRUTA DE TUS PLACERES";
  } else {
    homeText.textContent = "TIEMPO DE TRABAJAR";
  }
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    screens.forEach((s) => s.classList.remove("active"));
    navButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const target = btn.getAttribute("data-target");
    document.getElementById(target).classList.add("active");

    // Actualizar el título según la pantalla
    const titles = {
      home: "TAREAS & PLACERES",
      tareas: "TAREAS",
      recompensas: "RECOMPENSAS",
      perfil: "PERFIL",
    };
    sectionTitle.textContent = titles[target];

    if (target === "home") updateHomeMessage();
  });
});

updateHomeMessage();
