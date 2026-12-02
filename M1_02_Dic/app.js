
const cuposDisponibles = 10;
let usuarios = [{nombreUsuario: "weinerks", placa: "EEK24I"}];

const registroUsuario = (nombreUsuario, placa) => {
    usuarios.push({nombreUsuario: nombreUsuario, placa: placa});
    console.log("Registro realizado correctamente Bienvenido" + nombreUsuario);
}