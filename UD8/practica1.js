// Pedimos un usuario aleatorio al cargar la página.
fetch("https://randomuser.me/api/")
    .then(response => {
        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }
        return response.json();
    })
    .then(data => {
        const usuario = data.results[0];
        const foto = document.getElementById("foto");
        foto.src = usuario.picture.large;
        foto.hidden = false;
        document.getElementById("nombre").textContent = usuario.name.first + " " + usuario.name.last;
        document.getElementById("email").textContent = usuario.email;
        document.getElementById("direccion").textContent = usuario.location.street.name + " " + usuario.location.street.number + ", " + usuario.location.city;
        document.getElementById("estado").textContent = usuario.location.state;
    })
    .catch(error => {
        document.getElementById("mensaje").textContent = "Error: " + error.message;
    });
