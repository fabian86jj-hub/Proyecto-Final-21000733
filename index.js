// VARIABLES ÚTILES
// Precio base de la cotización, en quetzales, lo puede cambiar
const PRECIO_BASE = 2000;

// VALORES DE LOS RECARGOS
const EDAD_18 = 0.1; //10%
const EDAD_25 = 0.2; //20%
const EDAD_50 = 0.3; //30%

const RECARGO_HIJOS = 0.2; //20%

// RECARGO
var recargo_asegurado = 0;
var recargo_conyuge = 0;
var recargo_hijos = 0;
var recargo_total = 0;

// PRECIO FINAL
var precio_final = 0;

// MENSAJES DE ALERTA PARA INGRESAR DATOS
var nombre = prompt("Escribe aquí tu Nombre");
var edad = parseInt(prompt("Escribe tu edad en números"));

// VALIDAMOS QUE LA RESPUESTA SEA NÚMERO ÚNICAMENTE
while (isNaN(edad) || edad < 18) {
    if (isNaN(edad)) {
        alert("Debe de ingresar números únicamente");
    } else if (edad < 18) {
        alert("Lo sentimos, debe ser mayor de edad (18+) para contratar un seguro");
    }

    edad = parseInt(prompt("Escribe nuevamente tu edad si te has equivocado"));

}

var casado = prompt("¿Estás casado actualmente?");

// COMPROBAMOS EDAD DEL CÓNYUGE SOLO SI ESTÁ CASADO

var edad_conyuge = 0;
if ("SI" === casado.toUpperCase()) {
    edad_conyuge = parseInt(prompt("¿Cuál es la edad de tu cónyuge?"));

    // NOS ASEGURAMOS QUE INGRESE ÚNICAMENTE NÚMERO
    while (isNaN(edad_conyuge) || edad_conyuge < 18) {
        if (isNaN(edad_conyuge)) {
            alert("Solo debe ingresar números");
        } else if (edad_conyuge < 18) {
            alert("Su cónyuge debe ser mayor de edad");
        }

        edad_conyuge = parseInt(prompt("¿Qué edad tiene su cónyuge?"));
    }
}

var hijos = prompt("¿Tienes hijos o hijas?");

// COMPROBAMOS LA CANTIDAD DE HIJOS SOLAMENTE SI TIENEN
var cantidad_hijos = 0;
if ("SI" === hijos.toUpperCase()) {
    cantidad_hijos = parseInt(prompt("Por favor, indique la cantidad de hijos que tiene"));
    // NOS ASEGURAMOS QUE INGRESE ÚNICAMENTE NÚMERO
    while (isNaN(cantidad_hijos) || cantidad_hijos <= 0) {
        if (!Number.isFinite(cantidad_hijos)) { 
            alert("Ingrese solo el número de hijos que tiene");
        } else if (cantidad_hijos <= 0) {
            alert("La cantidad debe ser mayor o igual a 1");
        }

        cantidad_hijos = parseInt(prompt("Por favor, indique la cantidad de hijos que tiene"));
    }
}

/**
 * 1. convierta la cantidad de hijos a números
 */

// AQUI SE CALCULA EL RECARGO TOTAL BASADO EN LAS RESPUESTAS INGRESADAS

// CALCULO RECARGO POR EDAD
if (edad >= 18 && edad <= 24) {
    recargo_asegurado = PRECIO_BASE * EDAD_18;
} else if (edad >= 25 && edad <= 49) {
    recargo_asegurado = PRECIO_BASE * EDAD_25;
} else {
    recargo_asegurado = PRECIO_BASE * EDAD_50;
}


/**
 * 2. Recargo por la edad del conyuge
 */
// CALCULO RECARGO POR CONYUGE
if ("SI" === casado.toUpperCase()) {
    if (edad_conyuge >= 18 && edad_conyuge <= 24) {
        recargo_conyuge = PRECIO_BASE * EDAD_18;  
    } else if (edad_conyuge >= 25 && edad_conyuge <= 49) {
        recargo_conyuge = PRECIO_BASE * EDAD_25;  
    } else {
        recargo_conyuge = PRECIO_BASE * EDAD_50; 
    }

}
/**
 * 3. Recargo por la cantidad de hijos
 */

// RECARGOS POR HIJOS
if (hijos.toUpperCase() === "SI") {
    recargo_hijos = PRECIO_BASE * RECARGO_HIJOS * cantidad_hijos;
}

// Calculate total recargo
recargo_total = recargo_asegurado + recargo_conyuge + recargo_hijos;

precio_final = PRECIO_BASE + recargo_total;

// RESULTADOS
alert("Para el asegurado " + nombre);
alert("Todos sus recargos serán de: Q" + recargo_total);
alert("El precio total será de: Q" + precio_final);
