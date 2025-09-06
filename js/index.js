document.addEventListener('DOMContentLoaded', () => {
    // Traemos los elementos del dom
    const inputText = document.getElementById('inputText');
    const buttonText = document.getElementById('buttonText');

    // Hacemos el evento que guarde los datos
    buttonText.addEventListener('click', () => {
        // Obtenemos el valor del cuadro de texto
        const dato = inputText.value;
        
        // Lo guardamos en el localstorage con una clave
        localStorage.setItem('datoGuardado', dato);
        
        // Agregamos un aviso al usuario de que se guardó correctamente
        alert('¡Dato guardado con éxito!');
    });
});