let productos=[
    {titulo: "Abatataba", autor: "Walter Koza", precio: 12000},
    {titulo: "Oir a Darío", autor: "Darío Lancini", precio: 50000},
    {titulo: "Echándonos un palíndromo", autor: "Gilberto Prado", precio: 36000},
    {titulo: "El palíndromo imposible", autor: "José Luis Bernabéu Rico", precio: 42000},
    {titulo: "Somos Yo Soy: Palíndromos para niños", autor: "Julián Romero", precio: 45000}
];

let carrito=[]

// Acá se guarda la clave para el almacenamiento en el local storage.
const clave_carrito = "carrito";

function guardarCarrito() {
    localStorage.setItem(clave_carrito, JSON.stringify(carrito));
}

function cargarCarrito() {
    let carroGuardado = localStorage.getItem(clave_carrito);

    if (carroGuardado) {
       carrito = JSON.parse(carroGuardado); 
    }
}

function agregarAlCarrito(producto) {
    carrito.push(producto);
    actualizarCarrito();
}

// Elimina un producto del carrito según su índice correspondiente.
function eliminarDelCarrito(indice) {    
    let producto = carrito[indice];
    carrito.splice(indice, 1);
    actualizarCarrito();
}

function calcularTotal() {
    let total = 0;

    for (let producto of carrito) {
        total += producto.precio;
    }

    return total;
}

function mostrarProductos() {
    let listaProductos = document.getElementById("lista-productos");
    listaProductos.innerHTML = "";

    for (let i = 0; i < productos.length; i++) {
        let producto = productos[i];

        let item = document.createElement("li");
        item.className = "producto-item";

        item.innerHTML =
            "<span><strong><em>" + producto.titulo + "</em></strong></span>" +
            "<span class='producto-autor'>De " + producto.autor + "</span>" +
            "<span class='carrito-precio'> - $" + producto.precio + "</span>" +
            "<button class='btn-agregar' data-indice='" + i + "'>Agregar</button>";

        listaProductos.appendChild(item);
    }

    let botonesAgregar = document.querySelectorAll(".btn-agregar");

    for (let boton of botonesAgregar) {
        boton.addEventListener("click", function () {
            let index = boton.getAttribute("data-indice");
            agregarAlCarrito(productos[index]);
        });
    }
}

function actualizarCarrito() {
    let listaCarrito = document.getElementById("carrito-items");
    let cantidadEnCarrito = document.getElementById("cantidad-carrito")
    let totalCarrito = document.getElementById("total-carrito");

    listaCarrito.innerHTML = "";

    if (carrito.length === 0) {
        listaCarrito.innerHTML = "<li class='carrito-vacio'>Carrito vacío.</li>";
    } else {
        for (let i = 0; i < carrito.length; i++) {
            let producto = carrito[i];
            let nro_en_lista = i+1
            let item = document.createElement("li");
            item.className = "carrito-item";

            item.innerHTML =
                "<span><strong><em>" + nro_en_lista + ". " + producto.titulo + "</em></strong></span>" +
                "<span class='producto-autor'>De " + producto.autor + "</span>" +
                "<span class='carrito-precio'> - $" + producto.precio + "</span>" +
                "<button class='btn-eliminar' data-indice='" + i + "'>Eliminar</button>";

            listaCarrito.appendChild(item);
        }

        // Se define el evento asociado al botón Eliminar.
        let botonesEliminar = document.querySelectorAll(".btn-eliminar");

        for (let boton of botonesEliminar) {
            boton.addEventListener("click", function () {
                let index = boton.getAttribute("data-indice");
                eliminarDelCarrito(index);
            });
        }
    }

    cantidadEnCarrito.textContent = carrito.length;
    totalCarrito.textContent = "$" + calcularTotal();

    guardarCarrito();
}

function vaciarCarrito() {
    carrito = [];
    actualizarCarrito();
}

function finalizarCompra() {
    if (carrito.length === 0) {
        alert("El carrito está vacío. Agréguele algún producto.")
    } else {
        alert("¡Gracias por su compra! El monto total ha sido: $" + calcularTotal())
        vaciarCarrito()
    }
}

document.addEventListener("DOMContentLoaded", function () {

    cargarCarrito();

    mostrarProductos();
    actualizarCarrito();

    let botonVaciar = document.getElementById("btn-vaciar-carrito");
    botonVaciar.addEventListener("click", vaciarCarrito);

    let botonPagar = document.getElementById("btn-pagar");
    botonPagar.addEventListener("click", finalizarCompra);

});