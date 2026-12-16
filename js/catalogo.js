"use strict";

// 5.2 Filtro de obras por técnica
const botonesFiltro = document.querySelectorAll(".boton-filtro");
const obrasGaleria = document.querySelectorAll(".obra-item");
const resultadoFiltro = document.getElementById("resultado-filtro");

function actualizarConteo(cantidad) {
    if (resultadoFiltro) {
        resultadoFiltro.textContent = "Mostrando " + cantidad + " obra(s)";
    }
}

actualizarConteo(obrasGaleria.length);

for (let i = 0; i < botonesFiltro.length; i++) {
    botonesFiltro[i].addEventListener("click", function () {
        // Quitar la clase activa de todos los botones y ponerla en el clicado
        for (let j = 0; j < botonesFiltro.length; j++) {
            botonesFiltro[j].classList.remove("filtro-activo");
        }
        this.classList.add("filtro-activo");

        const tecnicaElegida = this.getAttribute("data-filtro");
        let visibles = 0;

        for (let k = 0; k < obrasGaleria.length; k++) {
            const tecnicaObra = obrasGaleria[k].getAttribute("data-tecnica");

            if (tecnicaElegida === "Todas" || tecnicaObra === tecnicaElegida) {
                obrasGaleria[k].style.display = "block";
                visibles = visibles + 1;
            } else {
                obrasGaleria[k].style.display = "none";
            }
        }

        actualizarConteo(visibles);
    });
}

// 5.3 Catálogo desde XML (data/obras.xml)
const contenedorXml = document.getElementById("catalogo-xml");

if (contenedorXml) {
    fetch("data/obras.xml")
        .then(function (respuesta) {
            return respuesta.text();
        })
        .then(function (textoXml) {
            const parser = new DOMParser();
            const docXml = parser.parseFromString(textoXml, "application/xml");

            // Detección de error de parseo
            const errores = docXml.getElementsByTagName("parsererror");
            if (errores.length > 0) {
                contenedorXml.textContent = "XML inválido";
                return;
            }

            // Leer la raíz y su atributo galeria
            const raiz = docXml.documentElement;
            const nombreGaleria = raiz.getAttribute("galeria");

            const parrafoContexto = document.createElement("p");
            parrafoContexto.textContent = "Catálogo: " + nombreGaleria;
            contenedorXml.appendChild(parrafoContexto);

            // Recorrer nodos <obra> y armar <ul><li>
            const lista = document.createElement("ul");
            const obrasXml = docXml.getElementsByTagName("obra");

            for (let i = 0; i < obrasXml.length; i++) {
                const obraActual = obrasXml[i];
                const anio = obraActual.getAttribute("anio");
                const titulo = obraActual.getElementsByTagName("titulo")[0].textContent;
                const artista = obraActual.getElementsByTagName("artista")[0].textContent;
                const tecnica = obraActual.getElementsByTagName("tecnica")[0].textContent;

                const item = document.createElement("li");
                item.textContent = titulo + " · " + artista + " · " + anio + " · " + tecnica;
                lista.appendChild(item);
            }

            contenedorXml.appendChild(lista);
        })
        .catch(function () {
            contenedorXml.textContent = "No se pudo cargar el archivo XML. Asegurate de abrir el sitio con Live Server.";
        });
}
