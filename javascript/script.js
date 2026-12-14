// JavaScript
alert("¡Bienvenido a nuestra página donde te enseñamos a preparar postres ricos y deliciosos! Disfruta de la experiencia y no olvides seguirnos en nuestras redes sociales para más recetas y consejos de cocina."); 
// BOTÓN DE ACCESIBILIDAD
const botonAccesibilidad = document.getElementById("accesibilidad");
botonAccesibilidad.addEventListener("click", function() {
    document.body.classList.toggle("modo-accesible");
});
// BOTÓN DE DATOS DE LA CREADORA
const botonDatos = document.getElementById("datosCreador");
function mostrarDatos() {
    alert("Creadora: Lara Cordova\ncorreo electrónico:cordovalaravictoria@gmail.com\nPágina web: Bizcochuelo de chocolate");
}
botonDatos.addEventListener("click", mostrarDatos);