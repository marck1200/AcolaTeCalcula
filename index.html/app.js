function agregar(valor) {
    document.getElementById("pantalla").value += valor;
    
function calcular() {
    try
document.getElementById("pantalla").value = eval (document.getElementById("pantalla").value)
} catch ( error)  {
document.getElementById("pantalla").value = "sintaxis error"
}

function borrarTodo(){
   document.getElementById("pantalla").value ="";
}
function borrarUno(){
    let pantalla = 
}
}