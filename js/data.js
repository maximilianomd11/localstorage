document.addEventListener('DOMContentLoaded', () => {
    // Obtenemos el elemento del dom donde vamos a mostrar lo que se guardo
    const dataSpan = document.getElementById('data');

    // Traemos el dato del localStorage usando la clave
    const dato = localStorage.getItem('datoGuardado');

   // Mostramos el dato si existe, sino un mensaje de que no se encontró
    if (dato) {
        dataSpan.textContent = dato;
    } else {
        dataSpan.textContent = 'No se encontró ningún dato.';
    }
});