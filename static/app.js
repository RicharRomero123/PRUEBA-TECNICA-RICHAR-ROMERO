const btnCargar = document.getElementById("btnCargar");
const contenedor = document.getElementById("contenedorPersonas");
const loader = document.getElementById("loader");

btnCargar.addEventListener("click", async () => {

    contenedor.innerHTML = "";

    loader.classList.remove("hidden");

    try {

        const response = await fetch("/api/personas");

        const personas = await response.json();

        loader.classList.add("hidden");

        personas.forEach(persona => {

            contenedor.innerHTML += `
            
                <div class="card">

                    <img src="${persona.fotografia}" alt="foto">

                    <h3>${persona.nombre}</h3>

                    <p><strong>Género:</strong> ${persona.genero}</p>

                    <p><strong>Ubicación:</strong> ${persona.ubicacion}</p>

                    <p><strong>Correo:</strong> ${persona.correo}</p>

                    <p><strong>Nacimiento:</strong> ${persona.fecha_nacimiento}</p>

                </div>

            `;
        });

    } catch (error) {

        loader.classList.add("hidden");

        contenedor.innerHTML = `
            <p>Error al cargar información</p>
        `;

        console.log(error);
    }

});