let edad1 = 20;

document.getElementById("boton1").addEventListener("click", function() {
    if (edad1 >= 18) {
        document.getElementById("parrafo1").textContent = "Eres mayor de edad";
    } else {
        document.getElementById("parrafo1").textContent = "Eres menor de edad";
    }
});

let nombreUsuario2 = "Nahuel";

document.getElementById("boton2").addEventListener("click", function() {
    if (nombreUsuario2 === "Nahuel") {
        document.getElementById("parrafo2").textContent = "Bienvenido Nahuel, ¿cómo estás?";
    } else {
        document.getElementById("parrafo2").textContent = "Bienvenido usuario";
    }
});

let nombreUsuario3 = "Marcos";

document.getElementById("boton3").addEventListener("click", function() {
    if (nombreUsuario3 === "Nahuel" || nombreUsuario3 === "Marcos") {
        document.getElementById("parrafo3").textContent =
            "Bienvenido " + nombreUsuario3 + " ¿cómo estás?";
    } else {
        document.getElementById("parrafo3").textContent =
            "Bienvenido " + nombreUsuario3;
    }
});

let numero = -5;

document.getElementById("boton4").addEventListener("click", function() {
    if (numero > 0) {
        document.getElementById("parrafo4").textContent = "El número es positivo";
    } else if (numero < 0) {
        document.getElementById("parrafo4").textContent = "El número es negativo";
    } else {
        document.getElementById("parrafo4").textContent = "El número es cero";
    }
});


let edad5 = 16;

document.getElementById("boton5").addEventListener("click", function() {
    if (edad5 >= 6 && edad5 <= 11) {
        document.getElementById("parrafo5").textContent = "Niño";
    } else if (edad5 >= 12 && edad5 <= 18) {
        document.getElementById("parrafo5").textContent = "Adolescente";
    } else if (edad5 >= 19 && edad5 <= 26) {
        document.getElementById("parrafo5").textContent = "Joven";
    } else if (edad5 >= 27 && edad5 <= 59) {
        document.getElementById("parrafo5").textContent = "Adulto";
    } else if (edad5 >= 60) {
        document.getElementById("parrafo5").textContent = "Anciano";
    } else {
        document.getElementById("parrafo5").textContent = "Edad fuera del rango";
    }
});

let dia = "sabado";

document.getElementById("boton6").addEventListener("click", function() {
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
    } else {
        document.getElementById("parrafo6").textContent = "Día no válido";
    }
});

let contrasenia = "secreto";

document.getElementById("boton7").addEventListener("click", function() {
    if (contrasenia === "secreto") {
        document.getElementById("parrafo7").textContent = "Acceso concedido";
    } else {
        document.getElementById("parrafo7").textContent = "Acceso denegado";
    }
});