let currentUser = null;

const productosIniciales = [
    { id: 1, nombre: "Shampoo de Romero", detalle: "250ml", precio: 25.00, stock: 15, categoria: "capilar", marca: "AlmaVerde", imagen: "https://i.ebayimg.com/images/g/m7kAAeSwS8FovPGc/s-l1600.webp", descripcion: "Shampoo fortalecedor de romero que estimula el crecimiento capilar y previene la caída.", modoUso: "Aplicar sobre el cabello húmedo, masajear el cuero cabelludo y enjuagar con abundante agua.", ingredientes: "Agua, extracto de romero, glicerina, tensioactivos naturales, conservante eco." },
    { id: 2, nombre: "Shampoo de Cebolla", detalle: "250ml", precio: 22.00, stock: 12, categoria: "capilar", marca: "BioNatur", imagen: "https://m.media-amazon.com/images/I/51S5fESzUoL._SS400_.jpg", descripcion: "Shampoo de cebolla ideal para acelerar el crecimiento del cabello y aportar brillo extremo sin olor a cebolla.", modoUso: "Aplicar sobre el cuero cabelludo mojado, masajear suavemente y aclarar. Usar 2-3 veces por semana.", ingredientes: "Extracto de bulbo de cebolla, agua purificada, coco-betaína, aceite esencial de lavanda." },
    { id: 3, nombre: "Shampoo de coco", detalle: "250ml", precio: 28.00, stock: 10, categoria: "capilar", marca: "TerraVital", imagen: "https://www.yaxcava.com/cdn/shop/products/Yaxcava-Coco-Izquierdo_f2c08cc1-c49b-42bb-96a5-aadba344e210_1000x.jpg?v=1617819633", descripcion: "Shampoo ultra hidratante de coco para cabellos secos y maltratados.", modoUso: "Aplicar en el cabello húmedo, frotar hasta hacer espuma y enjuagar bien.", ingredientes: "Aceite de coco prensado en frío, leche de coco, glicerina vegetal, agua." },
    { id: 4, nombre: "Tónico de Kion", detalle: "100ml", precio: 18.00, stock: 20, categoria: "capilar", marca: "AlmaVerde", imagen: "https://tikafarma.com/cdn/shop/products/Tonico-de-Kion_600x600_crop_center.jpg?v=1642701416", descripcion: "Tónico capilar a base de kion (jengibre) que combate la caspa y fortalece la raíz.", modoUso: "Rociar directamente sobre el cuero cabelludo limpio. No necesita enjuague.", ingredientes: "Extracto de jengibre (kion), agua destilada, aceite esencial de menta." },
    { id: 5, nombre: "Tónico de Cebolla", detalle: "100ml", precio: 18.00, stock: 18, categoria: "capilar", marca: "BioNatur", imagen: "https://feyal.cl/wp-content/uploads/2024/08/KL010039.jpg", descripcion: "Tratamiento intensivo con extracto de cebolla para evitar la caída del cabello.", modoUso: "Aplicar en la raíz, masajear por 5 minutos y dejar actuar. Uso diario recomendado.", ingredientes: "Agua, extracto concentrado de cebolla roja, vitaminas del complejo B." },
    { id: 6, nombre: "Acondicionador de Romero", detalle: "250ml", precio: 24.00, stock: 14, categoria: "capilar", marca: "TerraVital", imagen: "https://www.surnativa.cl/wp-content/uploads/2025/02/Acondicionador-romero-240-ml2.jpg", descripcion: "Acondicionador desenredante que nutre y da brillo, complementando el tratamiento anticaída.", modoUso: "Aplicar de medios a puntas después del shampoo, dejar actuar 3 minutos y enjuagar.", ingredientes: "Aceite esencial de romero, manteca de karité, BTMS, agua." },
    { id: 7, nombre: "Jabón de miel", detalle: "100g", precio: 10.00, stock: 30, categoria: "piel", marca: "AlmaVerde", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL6O_DLVzMKb-iECkoeFnQ3EZRJcBCaUmdxA&s", descripcion: "Jabón artesanal de miel con propiedades antibacterianas y humectantes.", modoUso: "Frotar el jabón entre las manos mojadas para hacer espuma y aplicar en el cuerpo o rostro.", ingredientes: "Miel de abeja orgánica, glicerina vegetal, aceite de almendras." },
    { id: 8, nombre: "Jabón de rosa mosqueta", detalle: "100g", precio: 12.00, stock: 25, categoria: "piel", marca: "BioNatur", imagen: "https://www.aquiconmiscosas.es/wp-content/uploads/2023/12/como-hacer-jabon-de-rosa-mosqueta.jpg", descripcion: "Jabón regenerador enriquecido con rosa mosqueta, ideal para atenuar cicatrices y manchas.", modoUso: "Uso diario durante la ducha o en la limpieza facial nocturna.", ingredientes: "Aceite de rosa mosqueta, base de jabón de glicerina, vitamina E." },
    { id: 9, nombre: "Jabón de carbón activado", detalle: "100g", precio: 11.00, stock: 22, categoria: "piel", marca: "TerraVital", imagen: "https://arelivalsoaps.com/cdn/shop/files/Carbon.jpg?v=1714839084&width=1946", descripcion: "Jabón purificante y détox que limpia los poros en profundidad y controla el exceso de sebo.", modoUso: "Lavar el rostro con movimientos circulares. Evitar el contorno de ojos. Usar 2 veces por semana.", ingredientes: "Carbón activado en polvo, aceite de coco, aceite esencial de árbol de té." },
    { id: 10, nombre: "Aceite de almendras", detalle: "30ml", precio: 15.00, stock: 20, categoria: "piel", marca: "AlmaVerde", imagen: "https://www.ecolution.pe/cdn/shop/files/ACEITES_VEGETAL_DE_ALMENDRAS_DULCES_30ML_1024x1024@2x.png?v=1758511243", descripcion: "Aceite de almendras dulces 100% puro para hidratar la piel seca y prevenir estrías.", modoUso: "Aplicar unas gotas sobre la piel limpia y masajear hasta su completa absorción.", ingredientes: "Aceite de Prunus amygdalus dulcis (Almendra dulce) prensado en frío." },
    { id: 11, nombre: "Aceite de ricino", detalle: "30ml", precio: 14.00, stock: 20, categoria: "piel", marca: "BioNatur", imagen: "https://www.artstoreperu.com/wp-content/uploads/2019/12/Aceite-de-Ricino.png", descripcion: "Aceite vegetal espeso, excelente para hidratar la piel y estimular el crecimiento de pestañas y cejas.", modoUso: "Aplicar con un hisopo en las cejas o con un masaje directo en zonas resecas de la piel.", ingredientes: "Aceite de ricino 100% puro." },
    { id: 12, nombre: "Desodorante de coco", detalle: "50g", precio: 16.00, stock: 15, categoria: "piel", marca: "TerraVital", imagen: "https://http2.mlstatic.com/D_NQ_NP_780296-MLA106715692026_022026-O.webp", descripcion: "Desodorante natural libre de aluminio, que neutraliza olores y permite la transpiración natural.", modoUso: "Aplicar una pequeña cantidad en las axilas limpias y secas.", ingredientes: "Aceite de coco, bicarbonato de sodio, almidón de maíz, cera de abejas." },
    { id: 13, nombre: "Shampo Neutro", detalle: "1 Litro", precio: 30.00, stock: 8, categoria: "insumos", marca: "AlmaVerde", imagen: "https://http2.mlstatic.com/D_922908-MLA78934022142_092024-C.jpg", descripcion: "Base de shampoo neutro libre de sal y parabenos, lista para personalizar con activos naturales.", modoUso: "Añadir extractos, aceites esenciales o principios activos hasta un máximo del 5%.", ingredientes: "Agua purificada, tensioactivos suaves, conservador cosmético." },
    { id: 14, nombre: "Aceite esencial de Caléndula", detalle: "30ml", precio: 20.00, stock: 12, categoria: "insumos", marca: "BioNatur", imagen: "https://www.ecolution.pe/cdn/shop/products/ACEITEVEGETALCALENDULA30ML_345x@2x.png?v=1665444787", descripcion: "Aceite esencial calmante y reparador, ideal para formulaciones destinadas a pieles sensibles.", modoUso: "Diluir antes de usar en la piel. Añadir a cremas, lociones o aceites portadores.", ingredientes: "Extracto puro de flores de caléndula." },
    { id: 15, nombre: "Aceite esencial de Romero", detalle: "30ml", precio: 19.00, stock: 12, categoria: "insumos", marca: "TerraVital", imagen: "https://www.ecolution.pe/cdn/shop/files/ACEITES_VEGETAL_DE_ROMERO_30ML_1024x1024@2x.png?v=1736444016", descripcion: "Aceite esencial 100% puro, estimulante, perfecto para la elaboración de cosmética capilar.", modoUso: "Uso cosmético. No ingerir. Diluir en bases portadoras para masajes o productos capilares.", ingredientes: "Aceite esencial de Rosmarinus officinalis." },
    { id: 16, nombre: "Glicerina vegetal", detalle: "250ml", precio: 12.00, stock: 25, categoria: "insumos", marca: "AlmaVerde", imagen: "https://http2.mlstatic.com/D_NQ_NP_861280-MPE75631164805_042024-O.webp", descripcion: "Humectante natural que retiene la humedad en la piel. Ideal para crear jabones, cremas y lociones.", modoUso: "Incorporar en la fase acuosa de las emulsiones o usar como solvente para extractos.", ingredientes: "Glicerina vegetal grado USP." },
    { id: 17, nombre: "Sorbato de potasio", detalle: "100g", precio: 15.00, stock: 30, categoria: "insumos", marca: "BioNatur", imagen: "https://www.artstoreperu.com/wp-content/uploads/2020/08/Sorbato-de-Potasio-min.jpg", descripcion: "Conservante natural para cosmética natural, eficaz contra hongos y levaduras.", modoUso: "Disolver en agua. Dosis recomendada del 0.1% al 0.3% del peso total de la fórmula.", ingredientes: "Sorbato de potasio en gránulos." },
    { id: 18, nombre: "BTMS", detalle: "100g", precio: 18.00, stock: 20, categoria: "insumos", marca: "TerraVital", imagen: "https://www.smaschemicals.com/wp-content/uploads/2024/12/cera-emulsionante-btms-50-scaled.jpg", descripcion: "Cera emulsionante auto-engrosante, excelente acondicionador capilar para productos sólidos y líquidos.", modoUso: "Fundir en la fase oleosa a unos 70°C. Proporción sugerida de 2% a 10%.", ingredientes: "Metosulfato de behentrimonio y alcohol cetearílico (BTMS)." }
];

document.addEventListener('DOMContentLoaded', function () {
    let productos = JSON.parse(localStorage.getItem('natura_productos'));
    if (!productos || productos.length < 18) {
        localStorage.setItem('natura_productos', JSON.stringify(productosIniciales));
    }

    const userSession = localStorage.getItem('natura_user');
    if (userSession) {
        currentUser = JSON.parse(userSession);
        updateUIForUser();
    } else {
        updateUIForLogout();
    }

    document.getElementById('userIcon')?.addEventListener('click', () => {
        if (!currentUser) window.location.href = 'login.html';
    });

    document.getElementById('logoutLink')?.addEventListener('click', logout);

    document.getElementById('searchIcon')?.addEventListener('click', () => {
        const modal = new bootstrap.Modal(document.getElementById('searchModal'));
        modal.show();
    });

    if (currentUser && currentUser.role === 'admin') {
        document.getElementById('adminPanel').style.display = 'block';
        loadAdminProducts();
        document.getElementById('showAddProductForm').addEventListener('click', () => {
            const form = document.getElementById('addProductForm');
            form.style.display = form.style.display === 'none' ? 'block' : 'none';
        });
        document.getElementById('saveProduct').addEventListener('click', addNewProduct);
    }

    const cards = document.querySelectorAll('.category-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                setTimeout(() => {
                    entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    cards.forEach(card => observer.observe(card));
});

function updateUIForUser() {
    const userIcon = document.getElementById('userIcon');
    if (userIcon) userIcon.style.display = 'none';
    const logoutLink = document.getElementById('logoutLink');
    if (logoutLink) logoutLink.style.display = 'inline-block';
}

function updateUIForLogout() {
    const userIcon = document.getElementById('userIcon');
    if (userIcon) userIcon.style.display = 'inline-block';
    const logoutLink = document.getElementById('logoutLink');
    if (logoutLink) logoutLink.style.display = 'none';
}

function logout() {
    localStorage.removeItem('natura_user');
    window.location.href = 'index.html';
}

function loadAdminProducts() {
    let productos = JSON.parse(localStorage.getItem('natura_productos'));
    renderAdminTable(productos);
}

function renderAdminTable(productos) {
    const container = document.getElementById('productListAdmin');
    if (!container) return;

    container.innerHTML = `
        <div class="table-responsive">
            <table class="table table-striped">
                <thead>
                    <tr><th>ID</th><th>Imagen</th><th>Nombre</th><th>Precio</th><th>Categoría</th><th>Marca</th><th>Acciones</th></tr>
                </thead>
                <tbody>
                    ${productos.map(p => `
                        <tr>
                            <td>${p.id}</td>
                            <td><img src="${p.imagen}" width="50" height="40" style="object-fit:cover; border-radius:8px;"></td>
                            <td><input type="text" id="nombre_${p.id}" value="${p.nombre}" class="form-control form-control-sm"></td>
                            <td><input type="number" id="precio_${p.id}" value="${p.precio}" class="form-control form-control-sm"></td>
                            <td>
                                <select id="categoria_${p.id}" class="form-control form-control-sm">
                                    <option value="piel" ${p.categoria === 'piel' ? 'selected' : ''}>Piel</option>
                                    <option value="capilar" ${p.categoria === 'capilar' ? 'selected' : ''}>Capilar</option>
                                    <option value="insumos" ${p.categoria === 'insumos' ? 'selected' : ''}>Insumos</option>
                                </select>
                            </td>
                            <td>
                                <select id="marca_${p.id}" class="form-control form-control-sm">
                                    <option value="BioNatur" ${p.marca === 'BioNatur' ? 'selected' : ''}>BioNatur</option>
                                    <option value="AlmaVerde" ${p.marca === 'AlmaVerde' ? 'selected' : ''}>AlmaVerde</option>
                                    <option value="TerraVital" ${p.marca === 'TerraVital' ? 'selected' : ''}>TerraVital</option>
                                </select>
                            </td>
                            <td>
                                <button class="btn btn-sm btn-primary m-1" onclick="updateProduct(${p.id})">Actualizar</button>
                                <button class="btn btn-sm btn-danger m-1" onclick="deleteProduct(${p.id})">Eliminar</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function addNewProduct() {
    const nombre = document.getElementById('newNombre')?.value;
    const detalle = document.getElementById('newDetalle')?.value;
    const precio = parseFloat(document.getElementById('newPrecio')?.value);
    const categoria = document.getElementById('newCategoria')?.value;
    const marca = document.getElementById('newMarca')?.value;

    if (!nombre || !precio) return alert('Nombre y precio son obligatorios');

    let productos = JSON.parse(localStorage.getItem('natura_productos'));
    const newId = productos.length + 1;
    const imagenesVariadas = [21, 29, 46, 58, 94, 96, 127, 132, 200, 254];
    const randomImageId = imagenesVariadas[Math.floor(Math.random() * imagenesVariadas.length)];
    const newProduct = {
        id: newId,
        nombre,
        detalle: detalle || "Producto natural",
        precio,
        categoria,
        marca,
        imagen: `https://picsum.photos/id/${randomImageId}/400/300`
    };
    productos.push(newProduct);
    localStorage.setItem('natura_productos', JSON.stringify(productos));
    loadAdminProducts();
    document.getElementById('addProductForm').style.display = 'none';
    document.getElementById('newNombre').value = '';
    document.getElementById('newDetalle').value = '';
    document.getElementById('newPrecio').value = '';
    alert('Producto añadido correctamente');
}

function updateProduct(id) {
    const nombre = document.getElementById(`nombre_${id}`)?.value;
    const precio = parseFloat(document.getElementById(`precio_${id}`)?.value);
    const categoria = document.getElementById(`categoria_${id}`)?.value;
    const marca = document.getElementById(`marca_${id}`)?.value;

    if (!nombre || isNaN(precio)) return alert('Datos inválidos');

    let productos = JSON.parse(localStorage.getItem('natura_productos'));
    const index = productos.findIndex(p => p.id == id);
    if (index !== -1) {
        productos[index].nombre = nombre;
        productos[index].precio = precio;
        productos[index].categoria = categoria;
        productos[index].marca = marca;
        localStorage.setItem('natura_productos', JSON.stringify(productos));
        loadAdminProducts();
        alert('Producto actualizado');
    }
}

function deleteProduct(id) {
    if (confirm('¿Eliminar producto?')) {
        let productos = JSON.parse(localStorage.getItem('natura_productos'));
        productos = productos.filter(p => p.id != id);
        localStorage.setItem('natura_productos', JSON.stringify(productos));
        loadAdminProducts();
        alert('Producto eliminado');
    }
}

function mostrarUsuariosRegistrados() {
    const usuarios = JSON.parse(localStorage.getItem('natura_usuarios')) || [];
    const container = document.getElementById('userListAdmin');
    if (!container) return;

    container.innerHTML = `
        <h3 class="mt-4">Usuarios Registrados</h3>
        <div class="table-responsive">
            <table class="table table-striped">
                <thead>
                    <tr><th>ID</th><th>Nombre</th><th>Email</th><th>Rol</th></tr>
                </thead>
                <tbody>
                    ${usuarios.map(u => `
                        <tr>
                            <td>${u.id || '-'}</td>
                            <td>${u.name || u.nombre || '-'}</td>
                            <td>${u.email}</td>
                            <td>${u.role || 'user'}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

window.updateProduct = updateProduct;
window.deleteProduct = deleteProduct;