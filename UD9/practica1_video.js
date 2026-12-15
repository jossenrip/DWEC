const video = document.getElementById("video");
const duracion = document.getElementById("duracion");
// Alternamos entre reproducir y pausar.
video.addEventListener("click", function () {
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
});
video.addEventListener("contextmenu", function (event) {
    event.preventDefault();
    if (!Number.isFinite(video.duration)) {
        duracion.textContent = "Espera a que cargue el vídeo";
        return;
    }
    const total = Math.floor(video.duration);
    const minutos = Math.floor(total / 60);
    const segundos = total % 60;
    duracion.textContent = minutos + " minutos y " + segundos + " segundos";
});
