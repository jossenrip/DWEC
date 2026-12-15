const video = document.getElementById("video");
const velocidad = document.getElementById("velocidad");
// Cambiamos la velocidad al seleccionar una opción.
velocidad.addEventListener("change", function () {
    video.playbackRate = Number(velocidad.value);
});
