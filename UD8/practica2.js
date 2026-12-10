// Ejecutamos las peticiones al pulsar el botón.
document.getElementById("buscar").addEventListener("click", buscarProducto);
async function buscarProducto() {
    const id = document.getElementById("producto").value.trim();
    const resultado = document.getElementById("resultado");
    const post = document.getElementById("post");
    const estado = document.getElementById("estado");
    resultado.textContent = "";
    post.textContent = "";
    estado.textContent = "Cargando...";
    if (id === "") {
        estado.textContent = "Introduce un ID";
        return;
    }
    try {
        // Primero obtenemos el producto.
        const response = await fetch("https://dummyjson.com/products/" + encodeURIComponent(id));
        if (!response.ok) {
            estado.textContent = "Status: " + response.status;
            return;
        }
        const producto = await response.json();
        resultado.textContent = "ID: " + producto.id + " - Título: " + producto.title + " - Precio: " + producto.price;
        const datos = { id: producto.id, title: producto.title, price: producto.price };
        // Enviamos los datos obtenidos.
        const respuestaPost = await fetch("https://httpbin.org/post", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos)
        });
        if (!respuestaPost.ok) {
            throw new Error("POST HTTP " + respuestaPost.status);
        }
        const devuelto = await respuestaPost.json();
        post.textContent = "Título devuelto: " + devuelto.json.title;
        estado.textContent = "Status: " + respuestaPost.status;
    } catch (error) {
        estado.textContent = "Error: " + error.message;
    }
}
