const mensaje = document.getElementById("mensaje");
// Obtenemos la latitud del usuario.
navigator.geolocation.getCurrentPosition(function (pos) {
    const latitud = pos.coords.latitude;
    if (latitud > 0) {
        document.body.style.backgroundColor = "blue";
    } else if (latitud < 0) {
        document.body.style.backgroundColor = "green";
    } else {
        document.body.style.backgroundColor = "yellow";
    }
    mensaje.textContent = "Latitud: " + latitud;
}, function (error) {
    mensaje.textContent = error.message;
});
