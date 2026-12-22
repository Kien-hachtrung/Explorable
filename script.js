const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        } else {
            entry.target.classList.remove("show");
        }
    });
});

const hiddenElements = document.querySelectorAll(".hidden");

hiddenElements.forEach((el) => observer.observe(el));

const starField = document.createElement("div");
starField.className = "glistening-stars";
starField.setAttribute("aria-hidden", "true");

const starCount = 85;

for (let i = 0; i < starCount; i++) {
    const star = document.createElement("span");
    const size = (Math.random() * 5 + 2).toFixed(1);
    const opacity = (Math.random() * 0.55 + 0.35).toFixed(2);
    const duration = (Math.random() * 3 + 2).toFixed(2);
    const delay = (Math.random() * -5).toFixed(2);

    star.className = "glistening-star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty("--star-size", `${size}px`);
    star.style.setProperty("--star-opacity", opacity);
    star.style.setProperty("--star-duration", `${duration}s`);
    star.style.setProperty("--star-delay", `${delay}s`);
    starField.appendChild(star);
}

document.body.prepend(starField);

document.querySelectorAll(".flip_card").forEach((flipCard) => {
    flipCard.addEventListener("click", () => {
        const isFlipped = flipCard.classList.toggle("is_flipped");
        flipCard.setAttribute("aria-pressed", String(isFlipped));
    });
});

const oxygenSlider = document.querySelector("#oxygen-slider");
const oxygenLevel = document.querySelector("#oxygen-level");
const demoScene = document.querySelector(".demo_scene");
const oxygenMolecule = document.querySelector(".oxygen_molecule");
const flame = document.querySelector(".flame");
const energyOutput = document.querySelector(".energy_output");

if (oxygenSlider && oxygenLevel && demoScene && oxygenMolecule && flame && energyOutput) {
    const updateCombustionDemo = () => {
        const progress = Number(oxygenSlider.value) / 80;
        const sceneWidth = demoScene.clientWidth;
        const moleculeTravel = sceneWidth * 0.29 * progress;
        const flameScale = 0.72 + progress * 0.75;
        const energyProgress = Math.max(0, (progress - 0.45) / 0.55);

        oxygenMolecule.style.transform = `translateX(${moleculeTravel}px)`;
        flame.style.transform = `translateX(-50%) scale(${flameScale})`;
        energyOutput.style.opacity = String(energyProgress);
        energyOutput.style.transform = `translateX(${energyProgress * 38}px)`;
    };

    oxygenSlider.addEventListener("input", updateCombustionDemo);
    updateCombustionDemo();
}

const wavelengthDemo = document.querySelector(".wavelength_demo");
const wavelengthToggle = document.querySelector(".wavelength_toggle");

if (wavelengthDemo && wavelengthToggle) {
    wavelengthToggle.addEventListener("click", () => {
        const isHot = wavelengthDemo.classList.toggle("is_hot");
        wavelengthToggle.setAttribute("aria-pressed", String(isHot));
        wavelengthToggle.textContent = isHot ? "Cooler" : "Hotter";
    });
}