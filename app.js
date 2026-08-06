let edad = 20;

document.getElementById("boton1").addEventListener("click", function () {

    if (edad >= 18) {
        document.getElementById("parrafo1").textContent = "Eres mayor de edad";
    } else {
        document.getElementById("parrafo1").textContent = "Eres menor de edad";
    }

});

    let nombreUsuario = "Nahuel";

    document.getElementById("boton2").addEventListener("click", function () {
    
        if (nombreUsuario === "Nahuel") {
            document.getElementById("parrafo2").textContent = "Bienvenido Nahuel, ¿cómo estás?";
        } else {
            document.getElementById("parrafo2").textContent = "Bienvenido usuario";
        }

}); 

let nombreUsuario2 = "Marcos";

document.getElementById("boton3").addEventListener("click", function () {

    if (nombreUsuario2 === "Nahuel" || nombreUsuario2 === "Marcos") {
        document.getElementById("parrafo3").textContent =
            "Bienvenido " + nombreUsuario2 + " ¿cómo estás?";
    } else {
        document.getElementById("parrafo3").textContent =
            "Bienvenido " + nombreUsuario2;
    }

});

let numero = -5;

document.getElementById("boton4").addEventListener("click", function () {

    if (numero > 0) {
        document.getElementById("parrafo4").textContent = "El número es positivo";
    } else if (numero < 0) {
        document.getElementById("parrafo4").textContent = "El número es negativo";
    } else {
        document.getElementById("parrafo4").textContent = "El número es cero";
    }

});

let edadCategoria = 25;

document.getElementById("boton5").addEventListener("click", function () {

    if (edadCategoria >= 6 && edadCategoria <= 11) {
        document.getElementById("parrafo5").textContent = "Niño";
    } else if (edadCategoria >= 12 && edadCategoria <= 18) {
        document.getElementById("parrafo5").textContent = "Adolescente";
    } else if (edadCategoria >= 19 && edadCategoria <= 26) {
        document.getElementById("parrafo5").textContent = "Joven";
    } else if (edadCategoria >= 27 && edadCategoria <= 59) {
        document.getElementById("parrafo5").textContent = "Adulto";
    } else if (edadCategoria >= 60) {
        document.getElementById("parrafo5").textContent = "Anciano";
    } else {
        document.getElementById("parrafo5").textContent = "Edad fuera de rango";
    }

});

let dia = "sabado";

document.getElementById("boton6").addEventListener("click", function () {

    if (
        dia === "lunes" ||
        dia === "martes" ||
        dia === "miercoles" ||
        dia === "jueves" ||
        dia === "viernes"
    ) {
        document.getElementById("parrafo6").textContent = "Es un día laborable";
    } else if (dia === "sabado" || dia === "domingo") {
        document.getElementById("parrafo6").textContent = "Es fin de semana";
    }

});

let contrasenia = "secreto";

document.getElementById("boton7").addEventListener("click", function () {

    if (contrasenia === "secreto") {
        document.getElementById("parrafo7").textContent = "Acceso concedido";
    } else {
        document.getElementById("parrafo7").textContent = "Acceso denegado";
    }

});