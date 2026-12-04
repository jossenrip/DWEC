const lista = document.getElementById('lista');

fetch('https://jsonplaceholder.typicode.com/users')
  .then((response) => {
    // Comprobar que la respuesta es correcta
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    return response.json(); // Parsear a JSON
  })
  .then((data) => {
    // Mostrar el array en consola
    console.log('Datos recibidos:', data);

    // Mostrar los usuarios en el HTML
    data.forEach((user) => {
      const li = document.createElement('li');
      li.textContent = `${user.name} - ${user.email}`; //Usar ` para sanitizar las variables
      lista.appendChild(li);
    });
  })
  .catch((error) => {
    console.error('Error en la petición:', error);
  });