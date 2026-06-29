const scrollSection = document.querySelector("#scroll");

const gta = document.querySelector(".GTA");
const color = document.querySelector(".color");
const white = document.querySelector(".white");

window.addEventListener("scroll", () => {

    const rect = scrollSection.getBoundingClientRect();

    // progreso basado en la section
    let progress = -rect.top / (rect.height - window.innerHeight);

    progress = Math.max(0, Math.min(progress, 1));

    gta.style.opacity = 1 - (progress * 2);

    color.style.opacity = 1 - progress;

    white.style.opacity = progress;

});


const hero2 = document.querySelector("#hero2");

window.addEventListener("scroll", () => {

    const rect = hero2.getBoundingClientRect();

    // empieza antes de llegar
    let progress =
        (window.innerHeight - rect.top) / window.innerHeight;

    progress = Math.max(0, Math.min(progress, 1));

    // zoom inverso
    const zoom = 130 - (progress * 20);

    hero2.style.backgroundSize = `${zoom}%`;

});


const heroContent =
    document.querySelector("#hero2 .container");

window.addEventListener("scroll", () => {

    const rect = heroContent.getBoundingClientRect();

    let progress =
        (window.innerHeight * 1.5 - rect.top)
        / window.innerHeight;

    progress = Math.max(0, Math.min(progress, 1));

    heroContent.style.opacity = progress;

});


const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    console.log(window.scrollY);

    if(window.scrollY > window.innerHeight * 1.4){

        header.style.opacity = "1";

        header.style.transform =
            "translateY(0px)";

        header.style.backdropFilter =
            "blur(10px)";

        header.style.background =
            "rgba(0,0,0,0.3)";

    } else {

        header.style.opacity = "0";

        header.style.transform =
            "translateY(-20px)";

    }

});


