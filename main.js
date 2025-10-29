//==================================
// Simulador de Tienda - Entrega 1 
// Gomez Miguel
//==================================

console.log("ENTREGA 1 - Gomez Ramon Miguel Jesus");
console.log("=====================");

//Variables

let producto = [
    {nombre: "Coquita", precio: 2500, stock: 10},
    {nombre: "Lays", precio: 1900, stock: 10},
    {nombre: "Malboro", precio: 2700, stock: 8},
    {nombre: "Gomitas", precio: 50, stock: 500},
    {nombre: "TopLine", precio: 1000, stock: 15},

];
let carrito = [];
let totalCompra= 0;

console.log("TIENDA CODER");

function mostraProducto (){
    for (let i = 0; i < producto.length; i++){
        console.log((i + 1) + ". " + producto[i].nombre + "- $" + producto[i].precio + " (Stock: " + producto[i].stock + ")"  );
    }
}

mostraProducto();

//Carrito

function agregarAlCarrito(numeroProducto, cantidad){
    let index = numeroProducto -1;

    if (numeroProducto >= 1 && numeroProducto <= producto.length){
        if (producto[index].stock >= cantidad) {
            carrito.push({
                nombre: producto[index].nombre,
                precio: producto[index].precio,
                cantidad: cantidad
            })

            producto[index].stock -= cantidad;
            console.log("Agregado: " + cantidad + " " + producto[index].nombre + " al carrito");
        } else {
            console.log("Stock insuficiente solo hay " + producto[index].stock + " disponibles");
        }
    }
}

console.log("\nSIMULANDO COMPRA");
agregarAlCarrito(1, 2); 
agregarAlCarrito(4, 10); 
agregarAlCarrito(3, 1); 

console.log("\nSTOCK LUEGO DE LA COMPRA");
mostraProducto(); // Ver cómo cambió el stock