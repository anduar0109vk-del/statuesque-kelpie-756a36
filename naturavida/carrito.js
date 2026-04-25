let carrito = [];

function cargarCarrito() {
    const carritoGuardado = localStorage.getItem('natura_carrito');
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
    }
    actualizarCarrito();
    actualizarContadorCarrito();
}

function guardarCarrito() {
    localStorage.setItem('natura_carrito', JSON.stringify(carrito));
    actualizarContadorCarrito();
}

function actualizarContadorCarrito() {
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    const contadores = document.querySelectorAll('#cartCount');
    contadores.forEach(contador => {
        if (contador) contador.textContent = totalItems;
    });
}

function agregarAlCarrito(productoId, cantidad = 1) {
    const currentUser = localStorage.getItem('natura_user');
    if (!currentUser) {
        alert('Por favor inicia sesión para añadir productos al carrito');
        window.location.href = 'login.html';
        return false;
    }

    let productos = JSON.parse(localStorage.getItem('natura_productos'));
    if (!productos) {
        alert('Error al cargar productos');
        return false;
    }

    const producto = productos.find(p => p.id === productoId);
    if (!producto) return false;

    // Verificar stock disponible
    const itemEnCarrito = carrito.find(item => item.id === productoId);
    const cantidadActualEnCarrito = itemEnCarrito ? itemEnCarrito.cantidad : 0;
    const nuevaCantidad = cantidadActualEnCarrito + cantidad;

    if (nuevaCantidad > producto.stock) {
        alert(`Stock insuficiente. Solo quedan ${producto.stock} unidades de ${producto.nombre}`);
        return false;
    }

    if (itemEnCarrito) {
        itemEnCarrito.cantidad = nuevaCantidad;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            detalle: producto.detalle,
            precio: producto.precio,
            imagen: producto.imagen,
            cantidad: cantidad,
            stock: producto.stock
        });
    }

    guardarCarrito();
    actualizarCarrito();
    return true;
}

function actualizarCarrito() {
    const carritoVacioDiv = document.getElementById('carritoVacio');
    const carritoProductosDiv = document.getElementById('carritoProductos');

    if (!carritoProductosDiv) return;

    if (carrito.length === 0) {
        if (carritoVacioDiv) carritoVacioDiv.style.display = 'block';
        carritoProductosDiv.style.display = 'none';
        return;
    }

    if (carritoVacioDiv) carritoVacioDiv.style.display = 'none';
    carritoProductosDiv.style.display = 'block';

    carritoProductosDiv.innerHTML = '';

    carrito.forEach((item) => {
        const itemTotal = item.precio * item.cantidad;
        const itemHtml = `
            <div class="cart-item">
                <div class="cart-item-imagen">
                    <img src="${item.imagen}" alt="${item.nombre}">
                </div>
                <div class="cart-item-info">
                    <h4>${item.nombre}</h4>
                    <p class="detalle">${item.detalle}</p>
                    <p class="precio-unitario">$${item.precio.toFixed(2)} c/u</p>
                </div>
                <div class="cart-item-cantidad">
                    <button onclick="cambiarCantidad(${item.id}, -1)">-</button>
                    <span>${item.cantidad}</span>
                    <button onclick="cambiarCantidad(${item.id}, 1)">+</button>
                </div>
                <div class="cart-item-precio">
                    $${itemTotal.toFixed(2)}
                </div>
                <button class="btn-eliminar" onclick="eliminarDelCarrito(${item.id})">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
        carritoProductosDiv.innerHTML += itemHtml;
    });

    calcularTotales();
}

function cambiarCantidad(productoId, cambio) {
    const item = carrito.find(i => i.id === productoId);
    if (item) {
        const nuevaCantidad = item.cantidad + cambio;

        // Obtener stock del producto desde localStorage
        let productos = JSON.parse(localStorage.getItem('natura_productos'));
        const producto = productos.find(p => p.id === productoId);

        if (nuevaCantidad <= 0) {
            eliminarDelCarrito(productoId);
        } else if (cambio > 0 && producto && nuevaCantidad > producto.stock) {
            alert(`No puedes agregar más de ${producto.stock} unidades de ${item.nombre}. Stock disponible: ${producto.stock}`);
        } else if (nuevaCantidad <= 99) {
            item.cantidad = nuevaCantidad;
            guardarCarrito();
            actualizarCarrito();
        }
    }
}

function eliminarDelCarrito(productoId) {
    carrito = carrito.filter(item => item.id !== productoId);
    guardarCarrito();
    actualizarCarrito();
}

function vaciarCarrito() {
    carrito = [];
    guardarCarrito();
    actualizarCarrito();
}

function calcularTotales() {
    const subtotal = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);

    // === Descuento del 10% si supera los $100 ===
    let descuento = 0;
    let descuentoAplicado = false;
    if (subtotal > 100) {
        descuento = subtotal * 0.10;
        descuentoAplicado = true;
    }

    const subtotalConDescuento = subtotal - descuento;
    const envio = subtotalConDescuento >= 75 ? 0 : 8.50;
    const total = subtotalConDescuento + envio;

    const subtotalElem = document.getElementById('subtotal');
    const descuentoElem = document.getElementById('descuento');
    const envioElem = document.getElementById('envio');
    const totalElem = document.getElementById('total');

    if (subtotalElem) subtotalElem.textContent = `$${subtotal.toFixed(2)}`;

    // Mostrar o crear elemento de descuento si no existe
    let descuentoRow = document.querySelector('.resumen-item.descuento');
    if (descuentoAplicado) {
        if (!descuentoRow) {
            const envioRow = document.querySelector('.resumen-item.envio') || document.querySelector('.resumen-item.total');
            const newRow = document.createElement('div');
            newRow.className = 'resumen-item descuento';
            newRow.innerHTML = `<span>Descuento (10%)</span><span class="text-danger">-$${descuento.toFixed(2)}</span>`;
            if (envioRow) envioRow.parentNode.insertBefore(newRow, envioRow);
        } else {
            descuentoRow.querySelector('span:last-child').innerHTML = `<span class="text-danger">-$${descuento.toFixed(2)}</span>`;
            descuentoRow.style.display = 'flex';
        }
    } else if (descuentoRow) {
        descuentoRow.style.display = 'none';
    }

    if (envioElem) envioElem.textContent = envio === 0 ? 'Gratis' : `$${envio.toFixed(2)}`;
    if (totalElem) totalElem.textContent = `$${total.toFixed(2)}`;

    return { subtotal, descuento, envio, total };
}

function procederPago() {
    const currentUser = localStorage.getItem('natura_user');
    if (!currentUser) {
        alert('Por favor inicia sesión para continuar');
        window.location.href = 'login.html';
        return;
    }

    if (carrito.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }

    const { total } = calcularTotales();
    const modalTotal = document.getElementById('modalTotal');
    if (modalTotal) modalTotal.textContent = `$${total.toFixed(2)}`;

    const modal = new bootstrap.Modal(document.getElementById('checkoutModal'));
    modal.show();
}

function vaciarCarritoYRedirigir() {
    vaciarCarrito();
    window.location.href = 'catalogo.html';
}

function verificarSesionNav() {
    const userSession = localStorage.getItem('natura_user');
    const userIcon = document.getElementById('userIconNav');
    const logoutLink = document.getElementById('logoutLinkNav');

    if (userSession) {
        if (userIcon) userIcon.style.display = 'none';
        if (logoutLink) logoutLink.style.display = 'inline-block';
        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('natura_user');
            window.location.href = 'index.html';
        });
    } else {
        if (userIcon) userIcon.style.display = 'inline-block';
        if (logoutLink) logoutLink.style.display = 'none';
        if (userIcon) {
            userIcon.addEventListener('click', () => {
                window.location.href = 'login.html';
            });
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    cargarCarrito();
    verificarSesionNav();

    const btnCheckout = document.getElementById('btnCheckout');
    if (btnCheckout) {
        btnCheckout.addEventListener('click', procederPago);
    }
});

window.agregarAlCarrito = agregarAlCarrito;
window.cambiarCantidad = cambiarCantidad;
window.eliminarDelCarrito = eliminarDelCarrito;
window.vaciarCarritoYRedirigir = vaciarCarritoYRedirigir;