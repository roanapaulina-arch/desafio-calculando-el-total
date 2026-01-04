// 1. Definir el precio base
const precio = 400000;

// 2. 
const precioSpan = document.querySelector(".precio-inicial");
const cantidadSpan = document.querySelector(".cantidad");
const valorTotalSpan = document.querySelector(".valor-total");

// Texto del precio
precioSpan.innerHTML = precio;

// Funciones aumentar y disminuir
function aumentar() {
    // Obtener la cantidad actual y sumarle 1
    let cantidad = Number(cantidadSpan.innerHTML);
    cantidad = cantidad + 1;
    
    // Actualizar el DOM con la nueva cantidad
    cantidadSpan.innerHTML = cantidad;
    
    // Calcular y actualizar el total [cite: 44]
    valorTotalSpan.innerHTML = cantidad * precio;
}

function disminuir() {
    let cantidad = Number(cantidadSpan.innerHTML);
    
    // Validar que la cantidad no sea menor a 0
    if (cantidad > 0) {
        cantidad = cantidad - 1;
        cantidadSpan.innerHTML = cantidad;
        valorTotalSpan.innerHTML = cantidad * precio;
    }
}


