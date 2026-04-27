console.log("Conectado");

// Esto levanta una ventana emergente con un texto e input
let edad = prompt("Ingrese su edad");

// el tipo de edad es str, porque un prompt() siempre devuelve str

// concatenando
document.writeln("<h3>Su edad es "+edad+"</h3>");
document.writeln("<h3>Su edad es ", edad,"</h3>");

// La mejor practica es template string
document.writeln(`<h3>Su edad es ${edad}</h3>`);

document.writeln(`Y su edad en 10 años mas sera ${edad+10}`);
// 3310 -> 43
document.writeln(`Y su edad en 10 años mas sera ${Number(edad)+10}`);