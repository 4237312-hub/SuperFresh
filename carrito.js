// --- FUNCIONES DEL CARRITO (localStorage) ---

// Obtener carrito guardado
function obtenerCarrito() {
    return JSON.parse(localStorage.getItem('superfresh_cart')) || [];
}

// Guardar carrito
function guardarCarrito(carrito) {
    localStorage.setItem('superfresh_cart', JSON.stringify(carrito));
    actualizarContadorHeader();
}

// Actualizar el número en el header en cualquier página
function actualizarContadorHeader() {
    const carrito = obtenerCarrito();
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    const badge = document.querySelector('.cart-count');
    if (badge) {
        badge.textContent = totalItems;
    }
}

// Agregar producto desde las tarjetas
function agregarAlCarrito(nombre, precio, imagen) {
    let carrito = obtenerCarrito();
    const index = carrito.findIndex(item => item.nombre === nombre);

    if (index !== -1) {
        carrito[index].cantidad += 1;
    } else {
        carrito.push({
            nombre: nombre,
            precio: parseFloat(precio.replace('$', '')),
            imagen: imagen,
            cantidad: 1
        });
    }

    guardarCarrito(carrito);
    
    // Notificación visual rápida al usuario
    alert(`¡${nombre} se agregó al carrito!`);
}

// Vincular botones "Agregar al carrito" en la página actual
function inicializarBotonesCompra() {
    const botones = document.querySelectorAll('.add-btn');
    botones.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tarjeta = e.target.closest('.product-card');
            const nombre = tarjeta.querySelector('h3').textContent;
            const precio = tarjeta.querySelector('.price').textContent;
            const imagen = tarjeta.querySelector('img').src;

            agregarAlCarrito(nombre, precio, imagen);
        });
    });
}

// --- RENDERIZADO DE LA PÁGINA CARRITO.HTML ---

function renderizarCarrito() {
    const contenedor = document.getElementById('cart-items-container');
    const totalElement = document.getElementById('cart-total-price');
    if (!contenedor) return; // Si no estamos en carrito.html, salir

    const carrito = obtenerCarrito();

    if (carrito.length === 0) {
        contenedor.innerHTML = '<p class="empty-cart-msg">Tu carrito está vacío. <a href="productos.html">Explora nuestros productos</a>.</p>';
        if (totalElement) totalElement.textContent = '$0.00';
        return;
    }

    let html = '';
    let totalGeneral = 0;

    carrito.forEach((item, index) => {
        const subtotal = item.precio * item.cantidad;
        totalGeneral += subtotal;

        html += `
            <div class="cart-item">
                <img src="${item.imagen}" alt="${item.nombre}">
                <div class="cart-item-details">
                    <h4>${item.nombre}</h4>
                    <p class="cart-item-price">$${item.precio.toFixed(2)} c/u</p>
                </div>
                <div class="cart-item-controls">
                    <button onclick="cambiarCantidad(${index}, -1)">-</button>
                    <span>${item.cantidad}</span>
                    <button onclick="cambiarCantidad(${index}, 1)">+</button>
                </div>
                <div class="cart-item-subtotal">$${subtotal.toFixed(2)}</div>
                <button class="remove-btn" onclick="eliminarProducto(${index})">🗑️</button>
            </div>
        `;
    });

    contenedor.innerHTML = html;
    if (totalElement) totalElement.textContent = `$${totalGeneral.toFixed(2)}`;
}

function cambiarCantidad(index, cambio) {
    let carrito = obtenerCarrito();
    carrito[index].cantidad += cambio;

    if (carrito[index].cantidad <= 0) {
        carrito.splice(index, 1);
    }

    guardarCarrito(carrito);
    renderizarCarrito();
}

function eliminarProducto(index) {
    let carrito = obtenerCarrito();
    carrito.splice(index, 1);
    guardarCarrito(carrito);
    renderizarCarrito();
}

// Finalizar Compra
function procesarPago(event) {
    event.preventDefault();
    const carrito = obtenerCarrito();

    if (carrito.length === 0) {
        alert('Tu carrito está vacío.');
        return;
    }

    // Limpiar carrito tras compra exitosa
    localStorage.removeItem('superfresh_cart');
    actualizarContadorHeader();

    alert('🎉 ¡Pago procesado con éxito! Gracias por tu compra en SuperFresh.');
    window.location.href = 'index.html';
}

// Inicialización global
document.addEventListener('DOMContentLoaded', () => {
    actualizarContadorHeader();
    inicializarBotonesCompra();
    renderizarCarrito();
});