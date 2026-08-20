
let ej1 = document.getElementById("parrafo1");
let botonEj1 = document.getElementById("boton1");
let inputEj1 = document.getElementById("input1");

let edad1 = 0;

botonEj1.addEventListener("click", function() {

    edad1 = inputEj1.value;

    if (edad1 >= 18) {
        ej1.textContent = "Eres mayor de edad";
    } else {
        ej1.textContent = "Eres menor de edad";
    }

});



let ej2 = document.getElementById("parrafo2");
let botonEj2 = document.getElementById("boton2");
let inputEj2 = document.getElementById("input2");

let nombreUsuario2 = "";

botonEj2.addEventListener("click", function() {

    nombreUsuario2 = inputEj2.value;

    if (nombreUsuario2 === "Nahuel") {
        ej2.textContent = "Bienvenido Nahuel, ¿cómo estás?";
    } else {
        ej2.textContent = "Bienvenido usuario";
    }

});



let ej3 = document.getElementById("parrafo3");
let botonEj3 = document.getElementById("boton3");
let inputEj3 = document.getElementById("input3");

let nombreUsuario3 = "";

botonEj3.addEventListener("click", function() {

    nombreUsuario3 = inputEj3.value;

    if (nombreUsuario3 === "Nahuel" || nombreUsuario3 === "Marcos") {
        ej3.textContent =
            "Bienvenido " + nombreUsuario3 + " ¿cómo estás?";
    } else {
        ej3.textContent =
            "Bienvenido " + nombreUsuario3;
    }

});


let ej4 = document.getElementById("parrafo4");
let botonEj4 = document.getElementById("boton4");
let inputEj4 = document.getElementById("input4");

let numero = 0;

botonEj4.addEventListener("click", function() {

    numero = inputEj4.value;

    if (numero > 0) {
        ej4.textContent = "El número es positivo";
    } else if (numero < 0) {
        ej4.textContent = "El número es negativo";
    } else {
        ej4.textContent = "El número es cero";
    }

});



let ej5 = document.getElementById("parrafo5");
let botonEj5 = document.getElementById("boton5");
let inputEj5 = document.getElementById("input5");

let edad5 = 0;

botonEj5.addEventListener("click", function() {

    edad5 = inputEj5.value;

    if (edad5 >= 6 && edad5 <= 11) {
        ej5.textContent = "Niño";
    } else if (edad5 >= 12 && edad5 <= 18) {
        ej5.textContent = "Adolescente";
    } else if (edad5 >= 19 && edad5 <= 26) {
        ej5.textContent = "Joven";
    } else if (edad5 >= 27 && edad5 <= 59) {
        ej5.textContent = "Adulto";
    } else if (edad5 >= 60) {
        ej5.textContent = "Anciano";
    } else {
        ej5.textContent = "Edad fuera del rango";
    }

});



let ej6 = document.getElementById("parrafo6");
let botonEj6 = document.getElementById("boton6");
let inputEj6 = document.getElementById("input6");

let dia = "";

botonEj6.addEventListener("click", function() {

    dia = inputEj6.value;

    if (
        dia === "lunes" ||
        dia === "martes" ||
        dia === "miercoles" ||
        dia === "jueves" ||
        dia === "viernes"
    ) {
        ej6.textContent = "Es un día laborable";
    } else if (dia === "sabado" || dia === "domingo") {
        ej6.textContent = "Es fin de semana";
    } else {
        ej6.textContent = "Día no válido";
    }

});



let ej7 = document.getElementById("parrafo7");
let botonEj7 = document.getElementById("boton7");
let inputEj7 = document.getElementById("input7");

let contrasenia = "";

botonEj7.addEventListener("click", function() {

    contrasenia = inputEj7.value;

    if (contrasenia === "secreto") {
        ej7.textContent = "Acceso concedido";
    } else {
        ej7.textContent = "Acceso denegado";
    }

});