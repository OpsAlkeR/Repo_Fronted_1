let cuposDisponibles = 10;

let usuarios = [{ nombreUsuario: "weinerks", placa: "EEK24I" }];

const registroUsuario = (nombreUsuario, placa) => {
  const placaNormalizada = placa.toUpperCase();
  usuarios.push({ nombreUsuario: nombreUsuario, placa: placaNormalizada });
  console.log(`Registro realizado correctamente. Bienvenido ${nombreUsuario}`);
};

const ingresarCupoParqueadero = (nombreUsuario, cuposActuales) => {
  if (cuposActuales > 0) {
    const cuposRestantes = cuposActuales - 1;
    console.log(`Ingreso aprobado para ${nombreUsuario}. Quedan ${cuposRestantes} cupos restantes`,);
    return cuposRestantes;
  } else {
    console.log(`No hay disponibilidad de cupos ${nombreUsuario} Salao vuelva mas tarde a ver si sí.`);
    return 0;
  }
};

const gestionarCupoTrasIngreso = (nombreUsuario) => {
  const deseaCupo = prompt(`${nombreUsuario}, ¿deseas parquear? (si / no)`);

  if (deseaCupo && deseaCupo.toLowerCase() === "si") {
    cuposDisponibles = ingresarCupoParqueadero(nombreUsuario, cuposDisponibles);
  } else {
    console.log(`Cupo no ocupado por el momento. Cupos disponibles actuales: ${cuposDisponibles}`);
  }
};

let seguirEnPrograma = true;

while (seguirEnPrograma) {
  const tieneUsuario = prompt("¿Ya esta registrado en el parqueadero? (si / no / salir)",);

  if (!tieneUsuario || tieneUsuario.toLowerCase() === "salir") {
    console.log("¡Gracias por usar el SPP (Sistema de Parqueadero Parchado)!");

    seguirEnPrograma = false;

  } else if (tieneUsuario.toLowerCase() === "no") {
    let deseaRegistrarse = "";
    let respuestaValida = false;

    while (!respuestaValida) {
      deseaRegistrarse = prompt("¿Deseas registrarte en el parqueadero? (si / no)");

      if (!deseaRegistrarse) {
        console.log("Entendido. ¡Gracias por usar el SPP (SPP (Sistema de Parqueadero Parchado)!");
        seguirEnPrograma = false;
        respuestaValida = true;
      } else if (deseaRegistrarse.toLowerCase() === "si") {
        respuestaValida = true;
        const nuevoUsuario = prompt("Ingresa tu nombre de usuario:");
        const entradaPlaca = prompt("Ingresa tu placa:");

        if (nuevoUsuario && entradaPlaca) {
          registroUsuario(nuevoUsuario, entradaPlaca);
        } else {
          console.log("Debes ingresar un nombre de usuario y una placa válidos.");
        }
      } else if (deseaRegistrarse.toLowerCase() === "no") {
        respuestaValida = true;
        console.log("Entendido. ¡Gracias por usar el SPP (SPP (Sistema de Parqueadero Parchado)!");
        seguirEnPrograma = false;
      } else {
        console.log("Opción no válida. Debes responder 'si' o 'no'.");
      }
    }
  } else if (tieneUsuario.toLowerCase() === "si") {
    const usuarioBuscado = prompt("Ingresa tu nombre de usuario:");
    const entradaPlaca = prompt("Ingresa tu placa:");

    if (usuarioBuscado && entradaPlaca) {
      const placaBuscada = entradaPlaca.toUpperCase();
      const encontrado = usuarios.find((u) => u.nombreUsuario === usuarioBuscado && u.placa === placaBuscada,);

      if (encontrado) {
        gestionarCupoTrasIngreso(encontrado.nombreUsuario);
      } else {
        console.log("Usuario o placa no encontrados.");
      }
    } else {
      console.log("Debes ingresar tu nombre de usuario y tu placa.");
    }
  } else {
    console.log("Asi no es, respuesta no válida. Escribe 'si', 'no' o 'salir'.");
  }
}
