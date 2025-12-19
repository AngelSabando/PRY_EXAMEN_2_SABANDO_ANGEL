var productos = [];

var select_producto = document.getElementById('select_producto');
var lista_lista_productos = document.getElementById('lista_productos');
var txt_total = document.getElementById('txt_total');

function agregarALista() {
    let nombreProducto = select_producto.value;

    let precio = 0;
    if (nombreProducto == "Cuaderno") precio = 10, categoriaProducto = 'utiles';
    else if (nombreProducto == "Lapiz") precio = 3, categoriaProducto = 'utiles';
    else if (nombreProducto == "Mochila") precio = 80, categoriaProducto = 'accesorio';
    

    let nuevoProducto = {
        nombre: nombreProducto,
        valor: precio,
        categoria: categoriaProducto
    };

    productos.push(nuevoProducto);

    actualizar();
}

function actualizar() {
    lista_productos.innerHTML = "";

    let totalPagar = 0;

    productos.forEach(function (producto, i) {

        let elementoLi = document.createElement('li');
        elementoLi.className = "list-group-item d-flex justify-content-between align-items-center";
        elementoLi.innerHTML = `
            ${producto.nombre} 
            <span class="fw-bold">$${producto.valor}</span>
         <span class="fw-bold">${producto.categoria}</span>`;

        lista_productos.appendChild(elementoLi);

    });
}

function calcularTotal() {

    let totalPagar = 0;
    productos.forEach(function (producto, i) {

        let elementoLi = document.createElement('li');
        elementoLi.className = "list-group-item d-flex justify-content-between align-items-center";
        elementoLi.innerHTML = `
            ${producto.nombre} 
            <span class="fw-bold">$${producto.valor}</span>
        `;

        totalPagar = totalPagar + producto.valor;
    });

    txt_total.textContent = "$" + totalPagar.toFixed(2);

}