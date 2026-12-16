"use strict";

// 5.1 Estado del atelier en index.html
const estadoAtelier = document.getElementById("estado-atelier");

if (estadoAtelier) {
    const hoy = new Date().getDay(); // 0 = domingo, 1 = lunes, ..., 6 = sábado

    if (hoy === 0 || hoy === 1) {
        estadoAtelier.textContent = "Hoy estamos cerrados";
        estadoAtelier.style.color = "#b00020";
        estadoAtelier.style.fontWeight = "bold";
    } else {
        estadoAtelier.textContent = "Hoy estamos abiertos · 14 a 20 h";
        estadoAtelier.style.color = "#8b3a2b";
        estadoAtelier.style.fontWeight = "bold";
    }

    console.log("Atelier Norte listo");
}

// 5.4 Clase Obra
class Obra {
    constructor(titulo, artista, tecnica) {
        this.titulo = titulo;
        this.artista = artista;
        this.tecnica = tecnica;
    }

    describir() {
        return this.titulo + " · " + this.artista + " · " + this.tecnica;
    }
}

// Función auxiliar simple para leer la cookie visitante=
function obtenerVisitanteCookie() {
    const cookies = document.cookie.split(";");
    for (let i = 0; i < cookies.length; i++) {
        const par = cookies[i].trim();
        if (par.startsWith("visitante=")) {
            return decodeURIComponent(par.substring("visitante=".length));
        }
    }
    return "";
}

// 5.5 Lógica de visita.html (cookie al cargar y envío del formulario)
const saludoCookie = document.getElementById("saludo-cookie");

if (saludoCookie) {
    const nombreGuardado = obtenerVisitanteCookie();
    if (nombreGuardado !== "") {
        saludoCookie.textContent = "Hola de nuevo, " + nombreGuardado;
    }
}

const formVisita = document.getElementById("form-visita");

if (formVisita) {
    formVisita.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const nombre = document.getElementById("nombre-visita").value.trim();
        const correo = document.getElementById("correo-visita").value.trim();
        const fecha = document.getElementById("fecha-visita").value;
        const personas = Number(document.getElementById("cantidad-personas").value);
        const acepto = document.getElementById("acepto-horarios").checked;

        const confirmacion = document.getElementById("confirmacion");
        const pedidoJson = document.getElementById("pedido-json");

        // Validaciones pedidas en 5.5
        if (nombre === "") {
            window.alert("Completá tu nombre");
            return;
        }

        if (personas < 1 || personas > 15 || isNaN(personas)) {
            window.alert("Los grupos son de 1 a 15 personas");
            return;
        }

        if (!acepto) {
            window.alert("Tenés que aceptar los horarios");
            return;
        }

        // Confirmación del usuario
        const confirmado = window.confirm("¿Confirmás la visita de " + nombre + "?");

        if (!confirmado) {
            confirmacion.textContent = "Solicitud cancelada";
            return;
        }

        // Si acepta: mensaje de confirmación
        confirmacion.textContent = "Solicitud confirmada para " + nombre + " (" + personas + " personas) el día " + fecha + ".";

        // Instancia de la clase Obra con datos fijos de la muestra actual
        const obraMuestra = new Obra("Horizonte del Litoral", "Lucía Méndez", "Pintura");

        const solicitud = {
            nombre: nombre,
            correo: correo,
            fecha: fecha,
            personas: personas,
            obraDestacada: obraMuestra.describir()
        };

        pedidoJson.textContent = JSON.stringify(solicitud, null, 2);

        // Guardar cookie y actualizar saludo
        document.cookie = "visitante=" + encodeURIComponent(nombre) + "; path=/";
        if (saludoCookie) {
            saludoCookie.textContent = "Hola de nuevo, " + nombre;
        }

        // Opcional de 5.5: aviso con setTimeout a los 2000 ms
        window.setTimeout(function () {
            const avisoCorreo = document.createElement("p");
            avisoCorreo.textContent = "Te vamos a escribir por correo";
            confirmacion.appendChild(avisoCorreo);
        }, 2000);
    });
}
