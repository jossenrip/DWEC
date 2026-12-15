const iniciar = document.getElementById("iniciar");
const detener = document.getElementById("detener");
const video = document.getElementById("video");
const descarga = document.getElementById("descarga");
const mensaje = document.getElementById("mensaje");
let stream;
let grabador;
let partes = [];
let url;
iniciar.addEventListener("click", async function () {
    iniciar.disabled = true;
    try {
        // Pedimos acceso a la cámara y al micrófono.
        stream = await navigator.mediaDevices.getUserMedia({video: true, audio: true});
        video.srcObject = stream;
        partes = [];
        grabador = new MediaRecorder(stream);
        grabador.addEventListener("dataavailable", function (event) {
            if (event.data.size > 0) {
                partes.push(event.data);
            }
        });
        grabador.addEventListener("stop", function () {
            const archivo = new Blob(partes, {type: grabador.mimeType});
            if (url) URL.revokeObjectURL(url);
            url = URL.createObjectURL(archivo);
            descarga.href = url;
            descarga.download = grabador.mimeType.includes("mp4") ? "captura.mp4" : "captura.webm";
            descarga.hidden = false;
            stream.getTracks().forEach(pista => pista.stop());
            video.srcObject = null;
            iniciar.disabled = false;
            mensaje.textContent = "Captura terminada";
        });
        grabador.start();
        descarga.hidden = true;
        detener.disabled = false;
        mensaje.textContent = "Grabando...";
    } catch (error) {
        if (stream) stream.getTracks().forEach(pista => pista.stop());
        video.srcObject = null;
        mensaje.textContent = "Error: " + error.message;
        iniciar.disabled = false;
    }
});
detener.addEventListener("click", function () {
    detener.disabled = true;
    grabador.stop();
});
