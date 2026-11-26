
let carrito = [];

// PRODUCTOS DE URBAN PILCHAS
const productos = [
    { id: "1", nombre: "LYON BORDO", precio: 25000 },
    { id: "2", nombre: "LYON AZUL", precio: 25000 },
    { id: "3", nombre: "JORDAN CHAPITA", precio: 15000 },
    { id: "4", nombre: "ADIDAS 3 LINEAS", precio: 15000 }
];

// ELEMENTOS DEL HTML
const botonesAgregar = document.querySelectorAll(".agregar");
const iconoCarrito = document.getElementById("abrir-carrito");
const panelCarrito = document.getElementById("carrito");
const botonCerrar = document.getElementById("cerrar-carrito");
const listaCarrito = document.getElementById("lista-carrito");
const contador = document.getElementById("contador");
const precioTotal = document.getElementById("total");
const botonFinalizar = document.getElementById("finalizar");
const fondo = document.getElementById("fondo-carrito");

// ABRIR CARRITO
iconoCarrito.addEventListener("click", () => {
    panelCarrito.classList.add("activo");
    fondo.classList.add("activo");
});

// CERRAR CARRITO
function cerrarCarrito() {
    panelCarrito.classList.remove("activo");
    fondo.classList.remove("activo");
}

botonCerrar.addEventListener("click", cerrarCarrito);
fondo.addEventListener("click", cerrarCarrito);

// AGREGAR PRODUCTOS
botonesAgregar.forEach(boton => {

    boton.addEventListener("click", () => {

        const id = boton.dataset.id;

        agregarAlCarrito(id);

    });

});

// FUNCION AGREGAR
function agregarAlCarrito(id) {

    const producto = productos.find(p => p.id === id);

    if (!producto) {
        alert("Producto no encontrado");
        return;
    }

    const existente = carrito.find(p => p.id === id);

    if (existente) {
        existente.cantidad++;
    } else {
        carrito.push({
            ...producto,
            cantidad: 1
        });
    }

    actualizarCarrito();

    panelCarrito.classList.add("activo");
    fondo.classList.add("activo");
}

// ELIMINAR PRODUCTOS
function eliminarDelCarrito(id) {

    carrito = carrito.filter(p => p.id !== id);

    actualizarCarrito();

}

// CAMBIAR CANTIDAD
function cambiarCantidad(id, cambio) {

    const producto = carrito.find(p => p.id === id);

    if (!producto) return;

    producto.cantidad += cambio;

    if (producto.cantidad <= 0) {
        eliminarDelCarrito(id);
    } else {
        actualizarCarrito();
    }

}

// ACTUALIZAR INTERFAZ
function actualizarCarrito() {

    listaCarrito.innerHTML = "";

    let total = 0;
    let cantidadProductos = 0;

    if (carrito.length === 0) {
        listaCarrito.innerHTML =
            "<p>Tu carrito está vacío.</p>";
    }

    carrito.forEach(item => {

        const subtotal = item.precio * item.cantidad;

        total += subtotal;
        cantidadProductos += item.cantidad;

        const elemento = document.createElement("div");

        elemento.classList.add("item-carrito");

        elemento.innerHTML = `
            <div>
                <h4>${item.nombre}</h4>
                <p>$${subtotal.toLocaleString("es-AR")}</p>

                <button class="eliminar" data-id="${item.id}">
                    Eliminar
                </button>
            </div>

            <div class="controles">
                <button class="restar" data-id="${item.id}">-</button>
                <span>${item.cantidad}</span>
                <button class="sumar" data-id="${item.id}">+</button>
            </div>
        `;

        listaCarrito.appendChild(elemento);

    });

    contador.textContent = cantidadProductos;

    precioTotal.textContent =
        "$" + total.toLocaleString("es-AR");

    // BOTONES SUMAR
    document.querySelectorAll(".sumar").forEach(boton => {
        boton.addEventListener("click", () => {
            cambiarCantidad(boton.dataset.id, 1);
        });
    });

    // BOTONES RESTAR
    document.querySelectorAll(".restar").forEach(boton => {
        boton.addEventListener("click", () => {
            cambiarCantidad(boton.dataset.id, -1);
        });
    });

    // BOTONES ELIMINAR
    document.querySelectorAll(".eliminar").forEach(boton => {
        boton.addEventListener("click", () => {
            eliminarDelCarrito(boton.dataset.id);
        });
    });

}

// FINALIZAR COMPRA
botonFinalizar.addEventListener("click", () => {

    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    alert("¡Gracias por comprar en URBAN PILCHAS!");

    carrito = [];

    actualizarCarrito();

    cerrarCarrito();

});
