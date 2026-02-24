const autos = [
    { marca: "Toyota", modelo: "Corolla", precio: 250000, imagen: "https://via.placeholder.com/200" },
    { marca: "Honda", modelo: "Civic", precio: 300000, imagen: "https://via.placeholder.com/200" },
    { marca: "Ford", modelo: "Mustang", precio: 800000, imagen: "https://via.placeholder.com/200" },
    { marca: "Chevrolet", modelo: "Camaro", precio: 750000, imagen: "https://via.placeholder.com/200" },
    { marca: "Nissan", modelo: "Versa", precio: 220000, imagen: "https://via.placeholder.com/200" }
];

function mostrarAutos(lista) {
    const contenedor = document.getElementById("resultados");
    contenedor.innerHTML = "";

    if (lista.length === 0) {
        contenedor.innerHTML = "<p>No se encontraron resultados</p>";
        return;
    }

    lista.forEach(auto => {
        contenedor.innerHTML += `
            <div class="auto-card">
                <img src="${auto.imagen}">
                <h3>${auto.marca} ${auto.modelo}</h3>
                <p>Precio: $${auto.precio}</p>
            </div>
        `;
    });
}

function filtrarAutos() {
    const texto = document.getElementById("busqueda").value.toLowerCase();
    const min = parseInt(document.getElementById("precioMin").value) || 0;
    const max = parseInt(document.getElementById("precioMax").value) || Infinity;

    const filtrados = autos.filter(auto =>
        (auto.marca.toLowerCase().includes(texto) ||
         auto.modelo.toLowerCase().includes(texto)) &&
        auto.precio >= min &&
        auto.precio <= max
    );

    mostrarAutos(filtrados);
}

mostrarAutos(autos);