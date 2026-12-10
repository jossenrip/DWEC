// Solicitamos los usuarios.
fetch("https://reqres.in/api/users?page=1")
    .then(response => {
        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }
        return response.json();
    })
    .then(data => {
        const lista = document.getElementById("lista");
        for (let i = 0; i < data.data.length; i++) {
            const usuario = data.data[i];
            const li = document.createElement("li");
            li.textContent = usuario.first_name + " - " + usuario.email;
            lista.appendChild(li);
        }
    })
    .catch(error => {
        document.getElementById("mensaje").textContent = "Error al cargar los datos";
        console.error(error);
    });
