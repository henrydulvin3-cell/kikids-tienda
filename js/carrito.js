// =====================================================
// KIKIDS - SISTEMA COMPLETO DE CARRITO
// =====================================================


// CARRITO GUARDADO

let carrito =
    JSON.parse(localStorage.getItem("carritoKikids")) || [];


// =====================================================
// IMÁGENES DE PRODUCTOS
// =====================================================

const imagenesProductos = {

    "Oso de Peluche": "img/oso.png",

    "Bloques de Madera": "img/bloques.png",

    "Carrito de Policía": "img/carro.png",

    "Muñeca Bebé": "img/muneca.png",

    "Rompecabezas": "img/puzzle.png",

    "Torre Apilable": "img/torre.png"

};


// =====================================================
// ELEMENTOS
// =====================================================

const contadorCarrito =
    document.getElementById("contadorCarrito");

const botonesAgregar =
    document.querySelectorAll(".agregar-carrito");

const botonCarrito =
    document.getElementById("botonCarrito");

const panelCarrito =
    document.getElementById("panelCarrito");

const overlayCarrito =
    document.getElementById("overlayCarrito");

const cerrarCarrito =
    document.getElementById("cerrarCarrito");

const listaCarrito =
    document.getElementById("listaCarrito");

const carritoVacio =
    document.getElementById("carritoVacio");

const carritoFooter =
    document.getElementById("carritoFooter");

const subtotalCarrito =
    document.getElementById("subtotalCarrito");

const totalCarrito =
    document.getElementById("totalCarrito");

const finalizarCompra =
    document.getElementById("finalizarCompra");

const vaciarCarrito =
    document.getElementById("vaciarCarrito");


// PAGO

const modalPago =
    document.getElementById("modalPago");

const cerrarPago =
    document.getElementById("cerrarPago");

const totalPago =
    document.getElementById("totalPago");

const metodosPago =
    document.querySelectorAll("input[name='metodoPago']");

const pagoTarjeta =
    document.getElementById("pagoTarjeta");

const pagoPaypal =
    document.getElementById("pagoPaypal");

const pagarTarjeta =
    document.getElementById("pagarTarjeta");

const pagarPaypal =
    document.getElementById("pagarPaypal");


// ÉXITO

const modalExito =
    document.getElementById("modalExito");

const continuarComprando =
    document.getElementById("continuarComprando");

const numeroPedido =
    document.getElementById("numeroPedido");


// =====================================================
// GUARDAR
// =====================================================

function guardarCarrito() {

    localStorage.setItem(
        "carritoKikids",
        JSON.stringify(carrito)
    );

}


// =====================================================
// FORMATO QUETZALES
// =====================================================

function dinero(numero) {

    return "Q." + Number(numero).toFixed(2);

}


// =====================================================
// CANTIDAD TOTAL
// =====================================================

function obtenerCantidadTotal() {

    return carrito.reduce(
        (total, producto) =>
            total + producto.cantidad,
        0
    );

}


// =====================================================
// TOTAL
// =====================================================

function obtenerTotal() {

    return carrito.reduce(
        (total, producto) =>
            total +
            producto.precio *
            producto.cantidad,
        0
    );

}


// =====================================================
// ACTUALIZAR CONTADOR
// =====================================================

function actualizarContador() {

    contadorCarrito.textContent =
        obtenerCantidadTotal();

}


// =====================================================
// AGREGAR PRODUCTO
// =====================================================

function agregarProducto(nombre, precio) {

    const existente =
        carrito.find(
            producto =>
                producto.nombre === nombre
        );


    if (existente) {

        existente.cantidad++;

    } else {

        carrito.push({

            nombre: nombre,

            precio: Number(precio),

            cantidad: 1

        });

    }


    guardarCarrito();

    actualizarInterfaz();

    mostrarMensaje(
        nombre + " agregado al carrito"
    );

}


// =====================================================
// BOTONES AGREGAR
// =====================================================

botonesAgregar.forEach(boton => {

    boton.addEventListener("click", () => {

        agregarProducto(

            boton.dataset.nombre,

            boton.dataset.precio

        );

    });

});


// =====================================================
// MOSTRAR CARRITO
// =====================================================

function mostrarCarrito() {

    listaCarrito.innerHTML = "";


    if (carrito.length === 0) {

        carritoVacio.style.display = "flex";

        carritoFooter.style.display = "none";

        return;

    }


    carritoVacio.style.display = "none";

    carritoFooter.style.display = "block";


    carrito.forEach((producto, index) => {

        const item =
            document.createElement("div");

        item.classList.add("item-carrito");


        const imagen =
            imagenesProductos[producto.nombre]
            || "img/logo.png";


        item.innerHTML = `

            <img
                src="${imagen}"
                alt="${producto.nombre}"
            >

            <div class="item-info">

                <h3>
                    ${producto.nombre}
                </h3>

                <div class="item-precio">

                    ${dinero(producto.precio)}

                </div>


                <div class="item-controles">

                    <div class="control-cantidad">

                        <button
                            onclick="disminuirCantidad(${index})"
                        >
                            −
                        </button>

                        <span>
                            ${producto.cantidad}
                        </span>

                        <button
                            onclick="aumentarCantidad(${index})"
                        >
                            +
                        </button>

                    </div>


                    <button
                        class="eliminar-item"
                        onclick="eliminarProducto(${index})"
                        title="Eliminar"
                    >

                        <i class="bi bi-trash3"></i>

                    </button>

                </div>

            </div>
        `;


        listaCarrito.appendChild(item);

    });


    const total = obtenerTotal();


    subtotalCarrito.textContent =
        dinero(total);

    totalCarrito.textContent =
        dinero(total);

}


// =====================================================
// AUMENTAR
// =====================================================

function aumentarCantidad(index) {

    carrito[index].cantidad++;

    guardarCarrito();

    actualizarInterfaz();

}


// =====================================================
// DISMINUIR
// =====================================================

function disminuirCantidad(index) {

    carrito[index].cantidad--;


    if (carrito[index].cantidad <= 0) {

        carrito.splice(index, 1);

    }


    guardarCarrito();

    actualizarInterfaz();

}


// =====================================================
// ELIMINAR
// =====================================================

function eliminarProducto(index) {

    carrito.splice(index, 1);

    guardarCarrito();

    actualizarInterfaz();

}


// =====================================================
// VACIAR CARRITO
// =====================================================

vaciarCarrito.addEventListener(
    "click",
    () => {

        if (carrito.length === 0)
            return;


        const confirmar =
            confirm(
                "¿Deseas vaciar todo el carrito?"
            );


        if (confirmar) {

            carrito = [];

            guardarCarrito();

            actualizarInterfaz();

        }

    }
);


// =====================================================
// ACTUALIZAR TODO
// =====================================================

function actualizarInterfaz() {

    actualizarContador();

    mostrarCarrito();

}


// =====================================================
// ABRIR / CERRAR CARRITO
// =====================================================

botonCarrito.addEventListener(
    "click",
    () => {

        panelCarrito.classList.add(
            "abierto"
        );

        overlayCarrito.classList.add(
            "activo"
        );

        document.body.style.overflow =
            "hidden";

    }
);


function ocultarCarrito() {

    panelCarrito.classList.remove(
        "abierto"
    );

    overlayCarrito.classList.remove(
        "activo"
    );

    document.body.style.overflow = "";

}


cerrarCarrito.addEventListener(
    "click",
    ocultarCarrito
);


overlayCarrito.addEventListener(
    "click",
    ocultarCarrito
);


// =====================================================
// FINALIZAR COMPRA
// =====================================================

finalizarCompra.addEventListener(
    "click",
    () => {

        if (carrito.length === 0) {

            mostrarMensaje(
                "El carrito está vacío"
            );

            return;

        }


        ocultarCarrito();


        totalPago.textContent =
            dinero(obtenerTotal());


        modalPago.classList.add(
            "activo"
        );


        document.body.style.overflow =
            "hidden";

    }
);


// =====================================================
// CERRAR PAGO
// =====================================================

cerrarPago.addEventListener(
    "click",
    () => {

        modalPago.classList.remove(
            "activo"
        );

        document.body.style.overflow = "";

    }
);


// =====================================================
// CAMBIAR MÉTODO
// =====================================================

metodosPago.forEach(input => {

    input.addEventListener(
        "change",
        () => {

            document
                .querySelectorAll(".metodo")
                .forEach(metodo => {

                    metodo.classList.remove(
                        "activo"
                    );

                });


            input
                .closest(".metodo")
                .classList.add(
                    "activo"
                );


            if (
                input.value === "tarjeta"
            ) {

                pagoTarjeta.style.display =
                    "block";

                pagoPaypal.style.display =
                    "none";

            } else {

                pagoTarjeta.style.display =
                    "none";

                pagoPaypal.style.display =
                    "block";

            }

        }
    );

});


// =====================================================
// FORMATO NÚMERO TARJETA
// =====================================================

const numeroTarjeta =
    document.getElementById(
        "numeroTarjeta"
    );


numeroTarjeta.addEventListener(
    "input",
    function () {

        let valor =
            this.value.replace(
                /\D/g,
                ""
            );


        valor =
            valor.substring(0, 16);


        this.value =
            valor.replace(
                /(.{4})/g,
                "$1 "
            ).trim();

    }
);


// =====================================================
// FORMATO VENCIMIENTO
// =====================================================

const vencimientoTarjeta =
    document.getElementById(
        "vencimientoTarjeta"
    );


vencimientoTarjeta.addEventListener(
    "input",
    function () {

        let valor =
            this.value.replace(
                /\D/g,
                ""
            );


        valor =
            valor.substring(0, 4);


        if (valor.length >= 3) {

            valor =
                valor.substring(0, 2)
                +
                "/"
                +
                valor.substring(2);

        }


        this.value = valor;

    }
);


// =====================================================
// SOLO NÚMEROS CVV
// =====================================================

const cvvTarjeta =
    document.getElementById(
        "cvvTarjeta"
    );


cvvTarjeta.addEventListener(
    "input",
    function () {

        this.value =
            this.value
                .replace(/\D/g, "")
                .substring(0, 4);

    }
);


// =====================================================
// PAGAR CON TARJETA
// =====================================================

pagarTarjeta.addEventListener(
    "click",
    () => {

        const nombre =
            document
                .getElementById(
                    "nombreTarjeta"
                )
                .value
                .trim();


        const numero =
            numeroTarjeta
                .value
                .replace(/\s/g, "");


        const vencimiento =
            vencimientoTarjeta
                .value
                .trim();


        const cvv =
            cvvTarjeta
                .value
                .trim();


        if (
            nombre === "" ||
            numero.length !== 16 ||
            vencimiento.length !== 5 ||
            cvv.length < 3
        ) {

            mostrarMensaje(
                "Completa correctamente los datos de pago"
            );

            return;

        }


        pagarTarjeta.innerHTML =
            `
            <span
                class="spinner-border spinner-border-sm"
            ></span>

            Procesando...
            `;


        pagarTarjeta.disabled = true;


        setTimeout(() => {

            compraExitosa();

            pagarTarjeta.innerHTML =
                `
                <i class="bi bi-lock-fill"></i>
                Pagar ahora
                `;


            pagarTarjeta.disabled = false;

        }, 1500);

    }
);


// =====================================================
// PAYPAL
// =====================================================

pagarPaypal.addEventListener(
    "click",
    () => {

        pagarPaypal.innerHTML =
            "Procesando con PayPal...";


        pagarPaypal.disabled = true;


        setTimeout(() => {

            compraExitosa();

            pagarPaypal.innerHTML =
                "<strong>Pay</strong>Pal";


            pagarPaypal.disabled = false;

        }, 1500);

    }
);


// =====================================================
// COMPRA EXITOSA
// =====================================================

function compraExitosa() {

    modalPago.classList.remove(
        "activo"
    );


    const numeroAleatorio =
        Math.floor(
            1000 +
            Math.random() * 9000
        );


    numeroPedido.textContent =
        "#KIKIDS" + numeroAleatorio;


    modalExito.classList.add(
        "activo"
    );


    // IMPORTANTE:
    // nunca guardamos los datos de tarjeta.

    carrito = [];

    guardarCarrito();

    actualizarInterfaz();

}


// =====================================================
// CONTINUAR COMPRANDO
// =====================================================

continuarComprando.addEventListener(
    "click",
    () => {

        modalExito.classList.remove(
            "activo"
        );


        document.body.style.overflow =
            "";

    }
);


// =====================================================
// MENSAJE
// =====================================================

function mostrarMensaje(texto) {

    const mensaje =
        document.createElement("div");


    mensaje.classList.add(
        "mensaje-carrito"
    );


    mensaje.innerHTML =
        `

        <i class="bi bi-check-circle-fill"></i>

        ${texto}

        `;


    document.body.appendChild(
        mensaje
    );


    setTimeout(() => {

        mensaje.classList.add(
            "mostrar"
        );

    }, 50);


    setTimeout(() => {

        mensaje.classList.remove(
            "mostrar"
        );


        setTimeout(() => {

            mensaje.remove();

        }, 400);

    }, 2200);

}


// =====================================================
// INICIAR
// =====================================================

actualizarInterfaz();
// =====================================================
// KIKIDS - BUSCADOR Y FILTROS
// =====================================================


// BUSCADOR

const buscadorProductos =
    document.getElementById("buscador");


// PRODUCTOS

const productosPagina =
    document.querySelectorAll(".producto");


// BOTONES FILTRO

const botonesFiltro =
    document.querySelectorAll(".filtro");


// SIN RESULTADOS

const sinResultados =
    document.getElementById("sinResultados");


// FILTRO ACTUAL

let categoriaActual = "todos";


// =====================================================
// NORMALIZAR TEXTO
// Permite buscar "muneca" aunque diga "Muñeca"
// =====================================================

function normalizarTexto(texto) {

    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

}


// =====================================================
// FILTRAR PRODUCTOS
// =====================================================

function filtrarProductos() {

    const textoBusqueda =
        normalizarTexto(
            buscadorProductos.value
        );


    let productosVisibles = 0;


    productosPagina.forEach(producto => {

        const nombreProducto =
            normalizarTexto(
                producto
                    .querySelector("h3")
                    .textContent
            );


        const categoriaProducto =
            producto.dataset.categoria;


        // Coincide búsqueda

        const coincideBusqueda =
            nombreProducto.includes(
                textoBusqueda
            );


        // Coincide categoría

        const coincideCategoria =
            categoriaActual === "todos"
            ||
            categoriaProducto === categoriaActual;


        // MOSTRAR U OCULTAR

        if (
            coincideBusqueda
            &&
            coincideCategoria
        ) {

            producto.classList.remove(
                "oculto"
            );

            productosVisibles++;

        } else {

            producto.classList.add(
                "oculto"
            );

        }

    });


    // MOSTRAR MENSAJE SI NO HAY RESULTADOS

    if (productosVisibles === 0) {

        sinResultados.classList.add(
            "mostrar"
        );

    } else {

        sinResultados.classList.remove(
            "mostrar"
        );

    }

}


// =====================================================
// BUSCADOR + BAJAR AUTOMÁTICAMENTE A LOS RESULTADOS
// =====================================================




// =====================================================
// BOTONES DE CATEGORÍAS
// =====================================================

botonesFiltro.forEach(boton => {

    boton.addEventListener(
        "click",
        () => {

            // QUITAR ACTIVO

            botonesFiltro.forEach(
                btn => {

                    btn.classList.remove(
                        "activo"
                    );

                }
            );


            // ACTIVAR BOTÓN

            boton.classList.add(
                "activo"
            );


            categoriaActual =
                boton.dataset.filtro;


            // FILTRAR

            filtrarProductos();
                    document
            .getElementById("productos")
            .scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }
    );

});
// =====================================================
// KIKIDS - BUSCADOR RÁPIDO TIPO TIENDA
// =====================================================

const resultadosBusqueda =
    document.getElementById("resultadosBusqueda");


// =====================================================
// MOSTRAR RESULTADOS
// =====================================================

function mostrarResultadosRapidos() {

    const texto =
        normalizarTexto(
            buscadorProductos.value
        );


    // También mantenemos funcionando
    // el filtro de productos de abajo

    filtrarProductos();


    // SI ESTÁ VACÍO, CERRAR

    if (texto === "") {

        resultadosBusqueda.innerHTML = "";

        resultadosBusqueda.classList.remove(
            "activo"
        );

        return;

    }


    // BUSCAR COINCIDENCIAS

    const encontrados = [];


    productosPagina.forEach(producto => {

        const nombre =
            producto
                .querySelector("h3")
                .textContent
                .trim();


        const nombreNormalizado =
            normalizarTexto(nombre);


        const categoria =
            producto.dataset.categoria;


        const coincideCategoria =
            categoriaActual === "todos"
            ||
            categoria === categoriaActual;


        if (
            nombreNormalizado.includes(texto)
            &&
            coincideCategoria
        ) {

            encontrados.push(producto);

        }

    });


    resultadosBusqueda.innerHTML = "";


    // =================================================
    // SI NO ENCUENTRA NADA
    // =================================================

    if (encontrados.length === 0) {

        resultadosBusqueda.innerHTML = `

            <div class="busqueda-vacia">

                <i class="bi bi-search"></i>

                <strong>
                    No encontramos productos
                </strong>

                <span>
                    Intenta buscar otro juguete.
                </span>

            </div>

        `;


        resultadosBusqueda.classList.add(
            "activo"
        );


        return;

    }


    // =================================================
    // TÍTULO
    // =================================================

    const titulo =
        document.createElement("div");


    titulo.classList.add(
        "resultados-titulo"
    );


    titulo.textContent =
        encontrados.length === 1
            ? "1 producto encontrado"
            : encontrados.length +
              " productos encontrados";


    resultadosBusqueda.appendChild(
        titulo
    );


    // =================================================
    // CREAR MINI PRODUCTOS
    // =================================================

    encontrados.forEach(producto => {

        const nombre =
            producto
                .querySelector("h3")
                .textContent
                .trim();


        const precio =
            producto
                .querySelector("p")
                .textContent
                .trim();


        const imagen =
            producto
                .querySelector("img")
                .src;


        const botonOriginal =
            producto
                .querySelector(
                    ".agregar-carrito"
                );


        const precioNumero =
            botonOriginal.dataset.precio;


        const resultado =
            document.createElement("div");


        resultado.classList.add(
            "resultado-item"
        );


        resultado.innerHTML = `

            <img
                src="${imagen}"
                alt="${nombre}"
            >

            <div class="resultado-info">

                <h4>
                    ${nombre}
                </h4>

                <span>
                    ${precio}
                </span>

            </div>

            <button
                class="resultado-agregar"
                title="Agregar al carrito"
            >

                <i class="bi bi-cart-plus"></i>

            </button>

        `;


        // =============================================
        // BOTÓN CARRITO DEL RESULTADO
        // =============================================

        const botonResultado =
            resultado.querySelector(
                ".resultado-agregar"
            );


        botonResultado.addEventListener(
            "click",
            (evento) => {

                evento.stopPropagation();


                agregarProducto(
                    nombre,
                    precioNumero
                );

            }
        );


        // =============================================
        // CLICK EN PRODUCTO
        // BAJA AL PRODUCTO SOLO SI EL USUARIO QUIERE
        // =============================================

        resultado.addEventListener(
            "click",
            () => {

                resultadosBusqueda
                    .classList
                    .remove("activo");


                producto.scrollIntoView({

                    behavior: "smooth",

                    block: "center"

                });


                // PEQUEÑO EFECTO

                producto.classList.add(
                    "producto-destacado"
                );


                setTimeout(() => {

                    producto.classList.remove(
                        "producto-destacado"
                    );

                }, 1500);

            }
        );


        resultadosBusqueda.appendChild(
            resultado
        );

    });


    resultadosBusqueda.classList.add(
        "activo"
    );

}


// =====================================================
// BUSCAR MIENTRAS ESCRIBE
// =====================================================

buscadorProductos.addEventListener(
    "input",
    mostrarResultadosRapidos
);


// =====================================================
// CUANDO HACE CLICK EN EL BUSCADOR
// =====================================================

buscadorProductos.addEventListener(
    "focus",
    () => {

        if (
            buscadorProductos
                .value
                .trim() !== ""
        ) {

            mostrarResultadosRapidos();

        }

    }
);


// =====================================================
// CERRAR AL HACER CLICK AFUERA
// =====================================================

document.addEventListener(
    "click",
    (evento) => {

        const contenedorBuscador =
            document.querySelector(
                ".buscador"
            );


        if (
            !contenedorBuscador.contains(
                evento.target
            )
        ) {

            resultadosBusqueda
                .classList
                .remove("activo");

        }

    }
);
// =====================================================
// KIKIDS - DETALLE DE PRODUCTOS
// =====================================================


// INFORMACIÓN EXTRA DE CADA PRODUCTO

const informacionProductos = {

    "Oso de Peluche": {

        descripcion:
            "Un suave y adorable oso de peluche ideal para acompañar a los pequeños durante sus juegos y momentos de descanso.",

        edad: "3+ años",

        stock: 8,

        categoria: "Peluches",

        etiqueta: "MÁS VENDIDO"

    },


    "Bloques de Madera": {

        descripcion:
            "Set de bloques de madera en diferentes formas y colores, ideal para estimular la creatividad, coordinación y aprendizaje.",

        edad: "2+ años",

        stock: 12,

        categoria: "Educativos",

        etiqueta: "EDUCATIVO"

    },


    "Carrito de Policía": {

        descripcion:
            "Divertido vehículo de policía de juguete perfecto para crear aventuras, desarrollar la imaginación y disfrutar horas de juego.",

        edad: "4+ años",

        stock: 6,

        categoria: "Vehículos",

        etiqueta: "POPULAR"

    },


    "Muñeca Bebé": {

        descripcion:
            "Tierna muñeca bebé diseñada para juegos de imaginación y cuidado, perfecta para crear historias y aventuras.",

        edad: "3+ años",

        stock: 9,

        categoria: "Muñecas",

        etiqueta: "NUEVO"

    },


    "Rompecabezas": {

        descripcion:
            "Colorido rompecabezas infantil que ayuda a desarrollar la concentración, memoria, coordinación y resolución de problemas.",

        edad: "5+ años",

        stock: 15,

        categoria: "Educativos",

        etiqueta: "RECOMENDADO"

    },


    "Torre Apilable": {

        descripcion:
            "Divertida torre apilable diseñada para desarrollar habilidades motoras, reconocimiento de colores y coordinación.",

        edad: "2+ años",

        stock: 10,

        categoria: "Educativos",

        etiqueta: "APRENDIZAJE"

    }

};


// =====================================================
// ELEMENTOS DEL MODAL
// =====================================================

const modalProducto =
    document.getElementById("modalProducto");


const cerrarProducto =
    document.getElementById("cerrarProducto");


const imagenDetalle =
    document.getElementById("imagenDetalle");


const nombreDetalle =
    document.getElementById("nombreDetalle");


const precioDetalle =
    document.getElementById("precioDetalle");


const descripcionDetalle =
    document.getElementById("descripcionDetalle");


const edadDetalle =
    document.getElementById("edadDetalle");


const stockDetalle =
    document.getElementById("stockDetalle");


const categoriaDetalle =
    document.getElementById("categoriaDetalle");


const etiquetaProducto =
    document.getElementById("etiquetaProducto");


const cantidadDetalle =
    document.getElementById("cantidadDetalle");


const menosDetalle =
    document.getElementById("menosDetalle");


const masDetalle =
    document.getElementById("masDetalle");


const agregarDesdeDetalle =
    document.getElementById("agregarDesdeDetalle");


// =====================================================
// PRODUCTO ACTUAL
// =====================================================

let productoDetalleActual = null;

let cantidadProductoDetalle = 1;


// =====================================================
// ABRIR DETALLE
// =====================================================

function abrirDetalleProducto(producto) {

    const nombre =
        producto
            .querySelector("h3")
            .textContent
            .trim();


    const imagen =
        producto
            .querySelector("img")
            .src;


    const boton =
        producto.querySelector(
            ".agregar-carrito"
        );


    const precio =
        Number(
            boton.dataset.precio
        );


    const informacion =
        informacionProductos[nombre];


    productoDetalleActual = {

        nombre: nombre,

        precio: precio

    };


    cantidadProductoDetalle = 1;


    // COLOCAR INFORMACIÓN

    imagenDetalle.src = imagen;

    imagenDetalle.alt = nombre;


    nombreDetalle.textContent =
        nombre;


    precioDetalle.textContent =
        dinero(precio);


    cantidadDetalle.textContent =
        cantidadProductoDetalle;


    // INFORMACIÓN EXTRA

    if (informacion) {

        descripcionDetalle.textContent =
            informacion.descripcion;


        edadDetalle.textContent =
            informacion.edad;


        stockDetalle.textContent =
            informacion.stock +
            " disponibles";


        categoriaDetalle.textContent =
            informacion.categoria.toUpperCase();


        etiquetaProducto.textContent =
            informacion.etiqueta;

    }


    // MOSTRAR

    modalProducto.classList.add(
        "activo"
    );


    document.body.style.overflow =
        "hidden";

}


// =====================================================
// CLICK SOBRE PRODUCTOS
// =====================================================

productosPagina.forEach(producto => {

    producto.addEventListener(
        "click",
        (evento) => {

            // Si tocó directamente el botón
            // agregar, no abrir modal.

            if (
                evento.target.closest(
                    ".agregar-carrito"
                )
            ) {

                return;

            }


            abrirDetalleProducto(
                producto
            );

        }
    );

});


// =====================================================
// BOTÓN MENOS
// =====================================================

menosDetalle.addEventListener(
    "click",
    () => {

        if (
            cantidadProductoDetalle > 1
        ) {

            cantidadProductoDetalle--;

            cantidadDetalle.textContent =
                cantidadProductoDetalle;

        }

    }
);


// =====================================================
// BOTÓN MÁS
// =====================================================

masDetalle.addEventListener(
    "click",
    () => {

        if (!productoDetalleActual)
            return;


        const informacion =
            informacionProductos[
                productoDetalleActual.nombre
            ];


        const stock =
            informacion
            ? informacion.stock
            : 20;


        if (
            cantidadProductoDetalle < stock
        ) {

            cantidadProductoDetalle++;

            cantidadDetalle.textContent =
                cantidadProductoDetalle;

        } else {

            mostrarMensaje(
                "No hay más unidades disponibles"
            );

        }

    }
);


// =====================================================
// AGREGAR VARIAS UNIDADES AL CARRITO
// =====================================================

agregarDesdeDetalle.addEventListener(
    "click",
    () => {

        if (!productoDetalleActual)
            return;


        const productoExistente =
            carrito.find(
                producto =>
                    producto.nombre ===
                    productoDetalleActual.nombre
            );


        if (productoExistente) {

            productoExistente.cantidad +=
                cantidadProductoDetalle;

        } else {

            carrito.push({

                nombre:
                    productoDetalleActual.nombre,

                precio:
                    productoDetalleActual.precio,

                cantidad:
                    cantidadProductoDetalle

            });

        }


        guardarCarrito();

        actualizarInterfaz();


        mostrarMensaje(
            cantidadProductoDetalle +
            " × " +
            productoDetalleActual.nombre +
            " agregado al carrito"
        );


        // CERRAR MODAL

        cerrarModalProducto();

    }
);


// =====================================================
// CERRAR MODAL
// =====================================================

function cerrarModalProducto() {

    modalProducto.classList.remove(
        "activo"
    );


    document.body.style.overflow =
        "";


    productoDetalleActual = null;

}


// BOTÓN X

cerrarProducto.addEventListener(
    "click",
    cerrarModalProducto
);


// CLICK EN EL FONDO

modalProducto.addEventListener(
    "click",
    (evento) => {

        if (
            evento.target === modalProducto
        ) {

            cerrarModalProducto();

        }

    }
);


// =====================================================
// CERRAR CON ESC
// =====================================================

document.addEventListener(
    "keydown",
    (evento) => {

        if (
            evento.key === "Escape"
            &&
            modalProducto.classList.contains(
                "activo"
            )
        ) {

            cerrarModalProducto();

        }

    }
);
// =====================================================
// KIKIDS - CATEGORÍAS PRINCIPALES
// =====================================================

const categoriasPrincipales =
    document.querySelectorAll(".categoria-click");


categoriasPrincipales.forEach(categoria => {

    categoria.addEventListener("click", () => {

        // OBTENER CATEGORÍA
        const categoriaSeleccionada =
            categoria.dataset.categoriaDestino;


        // CAMBIAR FILTRO ACTUAL
        categoriaActual =
            categoriaSeleccionada;


        // =================================================
        // MARCAR BOTÓN DE FILTRO CORRESPONDIENTE
        // =================================================

        botonesFiltro.forEach(boton => {

            boton.classList.remove("activo");


            if (
                boton.dataset.filtro ===
                categoriaSeleccionada
            ) {

                boton.classList.add("activo");

            }

        });


        // =================================================
        // LIMPIAR BUSCADOR
        // =================================================

        buscadorProductos.value = "";


        // CERRAR RESULTADOS DEL BUSCADOR
        if (resultadosBusqueda) {

            resultadosBusqueda.classList.remove(
                "activo"
            );

        }


        // =================================================
        // FILTRAR PRODUCTOS
        // =================================================

        filtrarProductos();


        // =================================================
        // BAJAR A PRODUCTOS
        // =================================================

        document
            .getElementById("productos")
            .scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

    });

});
// =====================================================
// KIKIDS - MENÚ HAMBURGUESA
// =====================================================

const botonMenu =
    document.getElementById("botonMenu");

const menuNavegacion =
    document.getElementById("menuNavegacion");


// =====================================================
// ABRIR / CERRAR
// =====================================================

botonMenu.addEventListener("click", (evento) => {

    evento.stopPropagation();

    menuNavegacion.classList.toggle(
        "menu-abierto"
    );


    const estaAbierto =
        menuNavegacion.classList.contains(
            "menu-abierto"
        );


    // CAMBIAR ICONO ☰ / X

    botonMenu.innerHTML =
        estaAbierto
            ? '<i class="bi bi-x-lg"></i>'
            : '<i class="bi bi-list"></i>';


    botonMenu.setAttribute(
        "aria-expanded",
        estaAbierto
    );

});


// =====================================================
// CERRAR AL TOCAR UNA OPCIÓN
// =====================================================

const linksMenu =
    menuNavegacion.querySelectorAll("a");


linksMenu.forEach(link => {

    link.addEventListener("click", () => {

        cerrarMenuMovil();

    });

});


// =====================================================
// FUNCIÓN CERRAR
// =====================================================

function cerrarMenuMovil() {

    menuNavegacion.classList.remove(
        "menu-abierto"
    );


    botonMenu.innerHTML =
        '<i class="bi bi-list"></i>';


    botonMenu.setAttribute(
        "aria-expanded",
        "false"
    );

}


// =====================================================
// CERRAR SI TOCA FUERA
// =====================================================

document.addEventListener("click", (evento) => {

    const header =
        document.querySelector(
            ".navbar-kikids"
        );


    if (
        window.innerWidth <= 850 &&
        !header.contains(evento.target)
    ) {

        cerrarMenuMovil();

    }

});


// =====================================================
// CERRAR CON ESC
// =====================================================

document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {

        cerrarMenuMovil();

    }

});


// =====================================================
// SI PASA DE CELULAR A PC
// =====================================================

window.addEventListener("resize", () => {

    if (window.innerWidth > 850) {

        cerrarMenuMovil();

    }

});