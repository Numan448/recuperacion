const user = prompt("ingresar usuario");
const password = prompt("ingresar contraseña");

const verify_user = (user, password) => {
    return user === "numan" && password === "numan447";
}

const resultado = document.querySelector(".Resultado");

if (resultado) {
    if (verify_user(user, password)) {
        resultado.innerHTML = "Hola " + user + ", bienvenido a tu cuenta.";
    } else {
        resultado.innerHTML = "Usuario o contraseña incorrectos.";
    }
}
