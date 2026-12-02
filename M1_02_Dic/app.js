let cuposDisponibles = 10;

let usuarios = [{ nombreUsuario: "weinerks", placa: "EEK24I" }];

const registroUsuario = (nombreUsuario, placa) => {
const placaNormalizada = placa.toUpperCase();
    usuarios.push({ nombreUsuario: nombreUsuario, placa: placaNormalizada });
    console.log(`Registro realizado correctamente. Bienvenido ${nombreUsuario}`);
};

const tieneUsuario = prompt("¿Ya tienes un usuario registrado? (si / no)");

if (tieneUsuario && tieneUsuario.toLowerCase() === "no") {
    const deseaRegistrarse = prompt("¿Deseas registrarte en el parqueadero? (si / no)");

if (deseaRegistrarse && deseaRegistrarse.toLowerCase() === "no") {
    console.log("Entendido. ¡Gracias por usar el sistema de parqueadero!");
} else if (deseaRegistrarse && deseaRegistrarse.toLowerCase() === "si") {
    const nuevoUsuario = prompt("Ingresa tu nombre de usuario:");
    const nuevaPlaca = prompt("Ingresa tu placa:");
    registroUsuario(nuevoUsuario, nuevaPlaca);
} else {
    console.log("Opción no válida. ¡Gracias por usar el sistema de parqueadero!");
}

} else if (tieneUsuario && tieneUsuario.toLowerCase() === "si") {
    const usuarioBuscado = prompt("Ingresa tu nombre de usuario:");
    const placaBuscada = prompt("Ingresa tu placa:").toUpperCase();

const encontrado = usuarios.find(
    (u) => u.nombreUsuario === usuarioBuscado && u.placa === placaBuscada
);

if (encontrado) {
    console.log(
    `Bienvenido de nuevo, ${encontrado.nombreUsuario}. Cupos disponibles: ${cuposDisponibles}`
);
    } else {
    console.log("Usuario o placa no encontrados.");
}
} else {
console.log("Respuesta no válida. Escribe 'si' o 'no'.");
}