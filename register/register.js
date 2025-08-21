document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector("form");

    form.addEventListener("submit", async function(e) {
        e.preventDefault(); // Evita que se recargue la página

        // Recogemos los valores del formulario
        const nombre = document.getElementById("nombre").value;
        const apellido = document.getElementById("apellido").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const fecha_nacimiento = document.getElementById("fecha_nacimiento").value;

        // Creamos el objeto usuario
        const nuevoUsuario = {
            nombre,
            apellido,
            email,
            password,
            fecha_nacimiento
        };

        try {
            const res = await fetch("http://localhost:8080/api/users/new", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(nuevoUsuario)
            });

            const data = await res.json();

            if (res.ok) {
                alert("Usuario creado correctamente");
                form.reset();
            } else {
                alert("Error: " + data.message);
            }
        } catch (error) {
            console.error("Error de conexión:", error);
            alert("No se pudo conectar con el servidor");
        }
    });
});
