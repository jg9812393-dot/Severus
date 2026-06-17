const imagenes = document.querySelectorAll("img");
imagenes.forEach(img => {

    img.addEventListener("click", () => {

        img.classList.add("animar");

        setTimeout(() => {
            img.classList.remove("animar");
        }, 500);

    });

});


const imagenes = document.querySelectorAll("img");

imagenes.forEach(img => {
    img.addEventListener("click", () => {

        img.classList.add("salto");

        setTimeout(() => {
            img.classList.remove("salto");
        }, 600);

    });
});
