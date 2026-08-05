//Definimos las fechas
var nacimiento = new Date(1980, 5, 31);
var hoy = new Date();
//Calculamos las diferencias entre las fechas
var edadMilisegundos = hoy - nacimiento;
//Convertimos a años, descartando los decimales
var edad = parseInt(edadMilisegundos/1000/60/60/24/365);
//mostramos la edad
alert (edadMilisegundos);
//Mostramos la edad convertida
alert(edad);
