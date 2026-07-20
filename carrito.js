// ========================================
// carrito.js — RopaMia
// ========================================

var carrito = [];

// Esperamos a que el HTML esté completamente cargado antes de ejecutar nada
document.addEventListener('DOMContentLoaded', function() {

var carritoPanel    = document.getElementById('carritoPanel');
var carritoOverlay  = document.getElementById('carritoOverlay');
var carritoContador = document.getElementById('carritoContador');
var carritoItems    = document.getElementById('carritoItems');
var carritoVacio    = document.getElementById('carritoVacio');
var carritoFooter   = document.getElementById('carritoFooter');
var carritoTotal    = document.getElementById('carritoTotal');

  // --- Abrir y cerrar el panel ---

document.getElementById('carritoBtn').addEventListener('click', function() {
    carritoPanel.classList.add('carrito-panel--abierto');
    carritoOverlay.classList.add('carrito-overlay--activo');
});

document.getElementById('carritoCerrar').addEventListener('click', function() {
    carritoPanel.classList.remove('carrito-panel--abierto');
    carritoOverlay.classList.remove('carrito-overlay--activo');
});

carritoOverlay.addEventListener('click', function() {
    carritoPanel.classList.remove('carrito-panel--abierto');
    carritoOverlay.classList.remove('carrito-overlay--activo');
});

  // --- Agregar producto al carrito ---

document.querySelectorAll('.btn-agregar').forEach(function(btn) {
    btn.addEventListener('click', function() {
    var card   = btn.closest('.card');
    var nombre = card.dataset.nombre;
    var precio = parseInt(card.dataset.precio);

    var existente = carrito.find(function(item) { return item.nombre === nombre; });
    if (existente) {
        existente.cantidad++;
    } else {
        carrito.push({ nombre: nombre, precio: precio, cantidad: 1 });
}

    actualizarCarrito();

    carritoPanel.classList.add('carrito-panel--abierto');
    carritoOverlay.classList.add('carrito-overlay--activo');
    });
});

  // --- Actualizar el carrito ---

function actualizarCarrito() {
    var totalItems = carrito.reduce(function(sum, item) { return sum + item.cantidad; }, 0);
    carritoContador.textContent = totalItems;

    carritoItems.innerHTML = '';

    if (carrito.length === 0) {
    carritoItems.appendChild(carritoVacio);
    carritoVacio.style.display  = 'block';
    carritoFooter.style.display = 'none';
    } else {
    carritoVacio.style.display  = 'none';
    carritoFooter.style.display = 'block';

    carrito.forEach(function(item, index) {
        var div = document.createElement('div');
        div.classList.add('carrito-item');
        div.innerHTML =
        '<div class="carrito-item__info">' +
            '<p class="carrito-item__nombre">' + item.nombre + '</p>' +
            '<p class="carrito-item__precio">$' + (item.precio * item.cantidad).toLocaleString('es-AR') + '</p>' +
        '</div>' +
        '<div class="carrito-item__controles">' +
            '<button class="ctrl-btn" onclick="cambiarCantidad(' + index + ', -1)">−</button>' +
            '<span class="carrito-item__cantidad">' + item.cantidad + '</span>' +
            '<button class="ctrl-btn" onclick="cambiarCantidad(' + index + ', 1)">+</button>' +
            '<button class="ctrl-btn ctrl-btn--eliminar" onclick="eliminarItem(' + index + ')">' +
            '<i class="fa-solid fa-trash"></i>' +
            '</button>' +
        '</div>';
        carritoItems.appendChild(div);
    });

      var total = carrito.reduce(function(sum, item) { return sum + item.precio * item.cantidad; }, 0);
    carritoTotal.textContent = '$' + total.toLocaleString('es-AR');
    }
}

  // Exponemos actualizarCarrito globalmente para que los onclick la puedan llamar
window.actualizarCarrito = actualizarCarrito;

});

// Estas funciones van fuera del DOMContentLoaded para que los onclick las encuentren
window.cambiarCantidad = function(index, cambio) {
carrito[index].cantidad += cambio;
if (carrito[index].cantidad <= 0) {
    carrito.splice(index, 1);
}
window.actualizarCarrito();
};

window.eliminarItem = function(index) {
carrito.splice(index, 1);
window.actualizarCarrito();
};