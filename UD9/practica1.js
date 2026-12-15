const cuenta = document.getElementById("cuenta");
const mensaje = document.getElementById("mensaje");
const boton = document.getElementById("permiso");
// Creamos una promesa que espera los milisegundos indicados.
function timeout(ms) {
    return new Promise(function (resolve) {
        setTimeout(resolve, ms);
    });
}
function notificar() {
    const aviso = new Notification("Nuevo vídeo", {
        body: "Pulsa para ver el nuevo vídeo",
        icon: "icono.png"
    });
    aviso.addEventListener("click", function () {
        window.location.href = "practica1_video.html";
        window.focus();
        aviso.close();
    });
}
let terminado = false;
if ("Notification" in window && Notification.permission === "default") {
    boton.hidden = false;
}
boton.addEventListener("click", async function () {
    const permiso = await Notification.requestPermission();
    boton.hidden = true;
    if (permiso === "granted" && terminado) {
        notificar();
        mensaje.textContent = "";
    }
});
async function cuentaAtras() {
    for (let i = 5; i >= 0; i--) {
        cuenta.textContent = i;
        if (i > 0) {
            await timeout(1000);
        }
    }
    terminado = true;
    if ("Notification" in window && Notification.permission === "granted") {
        notificar();
    } else {
        mensaje.textContent = "Activa las notificaciones para recibir el aviso";
    }
}
cuentaAtras();
