document.addEventListener("DOMContentLoaded", () => {
    const verAutosBtns = document.querySelectorAll(".ver-autos");
    const concesionariasSection = document.getElementById("concesionarias");
    const autosSection = document.getElementById("autos");
    const autosContainer = document.getElementById("autos-container");
    const volverBtn = document.getElementById("volver");
    const autosTitulo = autosSection.querySelector("h2");

    // ===== DATOS DE CONCESIONARIAS =====
    const concesionarias = {
        ford: {
            color: "success",
            mapa: "Av.+Álvarez+Thomas+901,+Buenos+Aires",
            info: {
                nombre: "Auto Special Ford",
                direccion: "Av. Álvarez Thomas 901, Buenos Aires",
                telefono: "(011) 4321-1234",
                email: "contacto@fordautos.com.ar",
                horario: "Lunes a Sábado de 9 a 18 hs",
                servicios: "Venta de 0KM, usados seleccionados, financiación, posventa y repuestos originales.",
                modelos: [
                    { nombre: "Ford Fiesta", imagen: "img/ford/ford_fiesta.png", descripcion: "El Ford Fiesta es un hatchback compacto, ideal para ciudad y viajes cortos.", comentarios: [] },
                    { nombre: "Ford Focus", imagen: "img/ford/ford_focus.jpg", descripcion: "El Ford Focus es un sedán y hatchback mediano, reconocido por su confort y seguridad.", comentarios: [] },
                    { nombre: "Ford EcoSport", imagen: "img/ford/blanco_ecosport.jpg", descripcion: "La Ford EcoSport es una SUV compacta, perfecta para ciudad y aventuras.", comentarios: [] },
                    { nombre: "Ford Ranger", imagen: "img/ford/ford_ranger.jpg", descripcion: "La Ford Ranger es una pickup robusta y versátil, ideal para trabajo y aventura.", comentarios: [] },
                    { nombre: "Ford Ka", imagen: "img/ford/ford_ka.png", descripcion: "El Ford Ka es un auto compacto, económico y ágil, ideal para la ciudad.", comentarios: [] },
                    { nombre: "Ford Territory", imagen: "img/ford/ford_territory.jpg", descripcion: "La Ford Territory es una SUV moderna y espaciosa, pensada para el confort familiar.", comentarios: [] }
                ]
            }
        },
        chevrolet: {
            color: "primary",
            mapa: "Av.+Forest+1350,+C1427+Buenos+Aires",
            info: {
                nombre: "Chevrolet Forest Car",
                direccion: "Av. Forest 1350, C1427 Cdad. Autónoma de Buenos Aires",
                telefono: "(011) 5678-4321",
                email: "contacto@chevroletforestcar.com.ar",
                horario: "Lunes a Sábado de 9 a 18 hs",
                servicios: "Venta de 0KM, usados seleccionados, financiación, posventa y repuestos originales.",
                modelos: [
                    { nombre: "Chevrolet Onix", imagen: "img/chevrolet/chevrolet_onix.jpeg", descripcion: "El Chevrolet Onix es un hatchback moderno y eficiente.", comentarios: [] },
                    { nombre: "Chevrolet Prisma", imagen: "img/chevrolet/chevrolet_prisma.png", descripcion: "El Chevrolet Prisma es un sedán compacto y económico.", comentarios: [] },
                    { nombre: "Chevrolet Tracker", imagen: "img/chevrolet/chevrolet_tracker.jpg", descripcion: "La Chevrolet Tracker es una SUV compacta con gran espacio.", comentarios: [] },
                    { nombre: "Chevrolet Cruze", imagen: "img/chevrolet/chevrolet_cruze.jpg", descripcion: "El Chevrolet Cruze es un sedán mediano, elegante y seguro.", comentarios: [] },
                    { nombre: "Chevrolet S10", imagen: "img/chevrolet/chevrolet_s10.jpeg", descripcion: "La Chevrolet S10 es una pickup robusta para trabajo y aventura.", comentarios: [] },
                    { nombre: "Chevrolet Spin", imagen: "img/chevrolet/chevrolet_spin.png", descripcion: "La Chevrolet Spin es una minivan familiar, espaciosa y versátil.", comentarios: [] }
                ]
            }
        },
        toyota: {
            color: "danger",
            mapa: "Av.+Rivadavia+8981,+Buenos+Aires",
            info: {
                nombre: "Toyota Kansai",
                direccion: "Av. Rivadavia 8991, Buenos Aires",
                telefono: "(011) 4321-5678",
                email: "contacto@toyotakansai.com.ar",
                horario: "Lunes a Sábado de 9 a 18 hs",
                servicios: "Venta de 0KM, usados seleccionados, financiación, posventa y repuestos originales.",
                modelos: [
                    { nombre: "Toyota Corolla", imagen: "img/toyota/toyota_corolla.jpg", descripcion: "El Toyota Corolla es un sedán confiable y eficiente.", comentarios: [] },
                    { nombre: "Toyota Hilux", imagen: "img/toyota/toyota_hilux.png", descripcion: "La Toyota Hilux es una pickup robusta y potente.", comentarios: [] },
                    { nombre: "Toyota Yaris", imagen: "img/toyota/toyota_yaris.jpg", descripcion: "El Toyota Yaris es un hatchback compacto y moderno.", comentarios: [] },
                    { nombre: "Toyota SW4", imagen: "img/toyota/toyota_sw4.jpg", descripcion: "La Toyota SW4 es una SUV familiar y segura.", comentarios: [] },
                    { nombre: "Toyota Etios", imagen: "img/toyota/toyota_etios.png", descripcion: "El Toyota Etios es un auto compacto, económico y ágil.", comentarios: [] },
                    { nombre: "Toyota Camry", imagen: "img/toyota/toyota_camry.png", descripcion: "El Toyota Camry es un sedán premium y confortable.", comentarios: [] }
                ]
            }
        }
    };

    // ===== CARACTERÍSTICAS TÉCNICAS =====
    const caracteristicas = {
        // FORD
        "Ford Fiesta": { "Tipo de Motor": "1.6L Ti-VCT Nafta", "Potencia": "120 CV", "Velocidad Máx.": "195 km/h", "Aceleración 0-100 km/h": "11,2 s", "Transmisión": "Manual 5 velocidades", "Peso": "1.150 kg" },
        "Ford Focus": { "Tipo de Motor": "2.0L Nafta", "Potencia": "170 CV", "Velocidad Máx.": "210 km/h", "Aceleración 0-100 km/h": "9,2 s", "Transmisión": "Manual / Automática", "Peso": "1.350 kg" },
        "Ford EcoSport": { "Tipo de Motor": "1.5L Nafta", "Potencia": "123 CV", "Velocidad Máx.": "180 km/h", "Aceleración 0-100 km/h": "12,5 s", "Transmisión": "Manual / Automática", "Peso": "1.260 kg" },
        "Ford Ranger": { "Tipo de Motor": "2.2L Diesel", "Potencia": "160 CV", "Velocidad Máx.": "170 km/h", "Aceleración 0-100 km/h": "11,8 s", "Transmisión": "Manual / Automática", "Peso": "2.100 kg" },
        "Ford Ka": { "Tipo de Motor": "1.5L Nafta", "Potencia": "105 CV", "Velocidad Máx.": "170 km/h", "Aceleración 0-100 km/h": "12,0 s", "Transmisión": "Manual", "Peso": "1.013 kg" },
        "Ford Territory": { "Tipo de Motor": "1.5L Turbo Nafta", "Potencia": "143 CV", "Velocidad Máx.": "190 km/h", "Aceleración 0-100 km/h": "10,5 s", "Transmisión": "Automática CVT", "Peso": "1.650 kg" },

        // CHEVROLET
        "Chevrolet Onix": { "Tipo de Motor": "1.0L Turbo Nafta", "Potencia": "116 CV", "Velocidad Máx.": "187 km/h", "Aceleración 0-100 km/h": "10,5 s", "Transmisión": "Manual / Automática 6 vel.", "Peso": "1.145 kg" },
        "Chevrolet Prisma": { "Tipo de Motor": "1.4L Nafta", "Potencia": "98 CV", "Velocidad Máx.": "170 km/h", "Aceleración 0-100 km/h": "12,2 s", "Transmisión": "Manual 5 vel.", "Peso": "1.060 kg" },
        "Chevrolet Tracker": { "Tipo de Motor": "1.2L Turbo Nafta", "Potencia": "132 CV", "Velocidad Máx.": "185 km/h", "Aceleración 0-100 km/h": "10,9 s", "Transmisión": "Automática 6 vel.", "Peso": "1.270 kg" },
        "Chevrolet Cruze": { "Tipo de Motor": "1.4L Turbo Nafta", "Potencia": "153 CV", "Velocidad Máx.": "210 km/h", "Aceleración 0-100 km/h": "8,5 s", "Transmisión": "Manual / Automática", "Peso": "1.300 kg" },
        "Chevrolet S10": { "Tipo de Motor": "2.8L Turbo Diesel", "Potencia": "200 CV", "Velocidad Máx.": "180 km/h", "Aceleración 0-100 km/h": "10,3 s", "Transmisión": "Manual / Automática 6 vel.", "Peso": "2.050 kg" },
        "Chevrolet Spin": { "Tipo de Motor": "1.8L Nafta", "Potencia": "105 CV", "Velocidad Máx.": "165 km/h", "Aceleración 0-100 km/h": "12,8 s", "Transmisión": "Manual 5 vel.", "Peso": "1.250 kg" },

        // TOYOTA
        "Toyota Corolla": { "Tipo de Motor": "2.0L Nafta", "Potencia": "170 CV", "Velocidad Máx.": "195 km/h", "Aceleración 0-100 km/h": "9,5 s", "Transmisión": "CVT / Manual", "Peso": "1.340 kg" },
        "Toyota Hilux": { "Tipo de Motor": "2.8L Turbo Diesel", "Potencia": "204 CV", "Velocidad Máx.": "175 km/h", "Aceleración 0-100 km/h": "10,7 s", "Transmisión": "Manual / Automática 6 vel.", "Peso": "2.030 kg" },
        "Toyota Yaris": { "Tipo de Motor": "1.5L Nafta", "Potencia": "107 CV", "Velocidad Máx.": "175 km/h", "Aceleración 0-100 km/h": "11,8 s", "Transmisión": "Manual / CVT", "Peso": "1.150 kg" },
        "Toyota SW4": { "Tipo de Motor": "2.8L Turbo Diesel", "Potencia": "204 CV", "Velocidad Máx.": "180 km/h", "Aceleración 0-100 km/h": "11,0 s", "Transmisión": "Automática 6 vel.", "Peso": "2.150 kg" },
        "Toyota Etios": { "Tipo de Motor": "1.5L Nafta", "Potencia": "103 CV", "Velocidad Máx.": "172 km/h", "Aceleración 0-100 km/h": "12,3 s", "Transmisión": "Manual", "Peso": "1.030 kg" },
        "Toyota Camry": { "Tipo de Motor": "2.5L Híbrido", "Potencia": "218 CV", "Velocidad Máx.": "200 km/h", "Aceleración 0-100 km/h": "8,3 s", "Transmisión": "Automática CVT", "Peso": "1.620 kg" }
    };

    // ===== FUNCIONES =====
    function mostrarModelos(key) {
        const { info, color, mapa } = concesionarias[key];
        autosSection.classList.remove("d-none");
        autosTitulo.textContent = info.nombre;

        let html = `
            <div class="col-12 mb-3">
                <div class="card border-${color}">
                    <div class="card-header bg-${color} text-white fw-bold">${info.nombre}</div>
                    <div class="card-body">
                        <h5 class="card-title">${info.direccion}</h5>
                        <p><strong>Teléfono:</strong> ${info.telefono}</p>
                        <p><strong>Email:</strong> ${info.email}</p>
                        <p><strong>Horario:</strong> ${info.horario}</p>
                        <p><strong>Servicios:</strong> ${info.servicios}</p>
                        <div class="mt-3">
                            <iframe src="https://www.google.com/maps?q=${mapa}&output=embed" 
                                width="100%" height="250" style="border:1px solid var(--bs-${color}); border-radius:8px;" 
                                allowfullscreen="" loading="lazy"></iframe>
                        </div>
                        <h4 class="mt-4 mb-3 text-${color}">Autos que se pueden encontrar</h4>
                    </div>
                </div>
            </div>
        `;

        info.modelos.forEach(auto => {
            html += `
                <div class="col-md-3">
                    <div class="card h-100">
                        <img src="${auto.imagen}" class="card-img-top" alt="${auto.nombre}">
                        <div class="card-body text-center">
                            <h5 class="card-title">${auto.nombre}</h5>
                            <button class="btn btn-outline-${color} mt-2 info-auto-btn" 
                                data-auto="${auto.nombre}" data-concesionaria="${key}">
                                Información en ${info.nombre}
                            </button>
                        </div>
                    </div>
                </div>`;
        });

        autosContainer.innerHTML = html;

        document.querySelectorAll(".info-auto-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const auto = info.modelos.find(a => a.nombre === btn.dataset.auto);
                mostrarInfoAuto(auto, key);
            });
        });
    }

    function mostrarInfoAuto(auto, key) {
        const { color } = concesionarias[key];

        autosContainer.innerHTML = `
            <div class="col-12 mb-3">
                <div class="card border-${color}">
                    <div class="card-header bg-${color} text-white fw-bold">${auto.nombre} - Información</div>
                    <div class="card-body text-center">
                        <img src="${auto.imagen}" alt="${auto.nombre}" class="img-fluid mb-3" style="max-width:350px;">
                        <h5 class="card-title">${auto.nombre}</h5>
                        <p>${auto.descripcion}</p>

                        <!-- Características técnicas -->
                        ${caracteristicas[auto.nombre] ? `
                            <h5 class="mt-4 mb-3">Ficha técnica</h5>
                            <div class="row mt-3">
                                ${Object.entries(caracteristicas[auto.nombre]).map(([key, value]) => `
                                    <div class="col-md-4 mb-2">
                                        <div class="card shadow-sm h-100">
                                            <div class="card-body p-2">
                                                <strong>${key}:</strong><br> ${value}
                                            </div>
                                        </div>
                                    </div>
                                `).join("")}
                            </div>
                        ` : ""}

                        <button class="btn btn-secondary mt-3" id="volverModelos">Volver a los modelos</button>
                        <button class="btn btn-${color} mt-3 ms-2" id="comentarBtn">Comentar</button>
                        <div id="comentarioForm" class="mt-3" style="display:none;">
                            <textarea class="form-control mb-2" id="comentarioInput" rows="2" placeholder="Escribe tu comentario..."></textarea>
                            <button class="btn btn-primary" id="enviarComentario">Enviar comentario</button>
                        </div>
                        <div id="comentariosList" class="mt-3"></div>
                    </div>
                </div>
            </div>
        `;

        mostrarComentarios(auto);

        document.getElementById("comentarBtn").addEventListener("click", () => {
            document.getElementById("comentarioForm").style.display = "block";
            document.getElementById("comentarioInput").focus();
        });

        document.getElementById("enviarComentario").addEventListener("click", () => {
            const comentario = document.getElementById("comentarioInput").value.trim();
            if (comentario) {
                auto.comentarios.push(comentario);
                document.getElementById("comentarioInput").value = "";
                mostrarComentarios(auto);
            }
        });

        document.getElementById("volverModelos").addEventListener("click", () => mostrarModelos(key));
    }

    function mostrarComentarios(auto) {
        const comentariosList = document.getElementById("comentariosList");
        comentariosList.innerHTML = "";
        auto.comentarios.forEach((comentario, idx) => {
            const div = document.createElement("div");
            div.className = "alert alert-secondary text-start mb-2 d-flex justify-content-between align-items-center";
            div.innerHTML = `<span>${comentario}</span>
                            <button class="btn btn-sm btn-danger ms-2">Eliminar</button>`;
            div.querySelector("button").addEventListener("click", () => {
                auto.comentarios.splice(idx, 1);
                mostrarComentarios(auto);
            });
            comentariosList.appendChild(div);
        });
    }

    // ===== EVENTOS PRINCIPALES =====
    verAutosBtns.forEach(btn => {
        btn.addEventListener("click", e => {
            e.preventDefault();
            concesionariasSection.classList.add("d-none");
            mostrarModelos(btn.dataset.concesionaria);
        });
    });

    volverBtn.addEventListener("click", () => {
        autosSection.classList.add("d-none");
        concesionariasSection.classList.remove("d-none");
        autosContainer.innerHTML = "";
    });
});
