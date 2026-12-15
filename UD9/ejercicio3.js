const mensaje = document.getElementById("mensaje");
document.getElementById("boton").addEventListener("click", mostrar);
async function mostrar() {
    if (!("Notification" in window)) {
        mensaje.textContent = "Notificaciones no disponibles";
        return;
    }
    let permiso = Notification.permission;
    if (permiso === "default") {
        permiso = await Notification.requestPermission();
    }
    if (permiso === "granted") {
        // Creamos la notificación.
        new Notification("Bienvenido", {
            body: "Esta es una notificación de prueba",
            icon: "icono.png"
        });
        mensaje.textContent = "Notificación enviada";
    } else {
        mensaje.textContent = "Permiso no concedido";
    }
}
