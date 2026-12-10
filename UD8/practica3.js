// Solicitamos el mapa cuando se pulsa el botón.
document.getElementById("cargar").addEventListener("click", cargarMapa);

async function cargarMapa() {
    const clave = document.getElementById("clave").value.trim();
    const mensaje = document.getElementById("mensaje");
    const mapa = document.getElementById("mapa");

    if (clave === "") {
        mensaje.textContent = "Introduce tu API Key";
        return;
    }

    mensaje.textContent = "Cargando mapa...";

    try {
        const response = await fetch("https://opendata.aemet.es/opendata/api/mapasygraficos/analisis?api_key=" + encodeURIComponent(clave));

        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }

        const data = await response.json();

        if (!data.datos) {
            throw new Error("No se ha recibido la URL del mapa");
        }

        // Mostramos el mapa cuando termina de cargar.
        mapa.onload = function () {
            mapa.hidden = false;
            document.getElementById("controles").hidden = true;
            mensaje.textContent = "";

            // Giramos y centramos el mapa.
            mapa.style.position = "fixed";
            mapa.style.top = "50%";
            mapa.style.left = "50%";
            mapa.style.width = "auto";
            mapa.style.height = "auto";
            mapa.style.maxWidth = "90vh";
            mapa.style.maxHeight = "95vw";
            mapa.style.transform = "translate(-50%, -50%) rotate(90deg)";
        };

        mapa.onerror = function () {
            mensaje.textContent = "Error al descargar el mapa";
        };

        mapa.src = data.datos;

    } catch (error) {
        mensaje.textContent = "Error: " + error.message;
    }
}