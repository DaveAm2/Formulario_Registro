// Validación en tiempo real para teléfono (solo números)
document.getElementById('telefono').addEventListener('input', function (e) {
    this.value = this.value.replace(/[^0-9]/g, '');
});

function validarFormulario() {
    let valido = true;

    // 1. Validar nombre
    const nombre = document.getElementById('nombre');
    const nombreError = document.getElementById('nombreError');
    if (nombre.value.trim() === '') {
        nombreError.style.display = 'block';
        nombre.style.borderColor = '#e74c3c';
        valido = false;
    } else {
        nombreError.style.display = 'none';
        nombre.style.borderColor = '#e0e0e0';
    }

    // 2. Validar email
    const email = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        emailError.style.display = 'block';
        email.style.borderColor = '#e74c3c';
        valido = false;
    } else {
        emailError.style.display = 'none';
        email.style.borderColor = '#e0e0e0';
    }

    // 3. Validar teléfono
    const telefono = document.getElementById('telefono');
    const telefonoError = document.getElementById('telefonoError');
    const telefonoRegex = /^[0-9]{10}$/;
    if (!telefonoRegex.test(telefono.value)) {
        telefonoError.style.display = 'block';
        telefono.style.borderColor = '#e74c3c';
        valido = false;
    } else {
        telefonoError.style.display = 'none';
        telefono.style.borderColor = '#e0e0e0';
    }

    // 4. Validar tipo de entrada
    const tipoEntrada = document.querySelector('input[name="tipoEntrada"]:checked');
    const entradaError = document.getElementById('entradaError');

    if (!tipoEntrada) {
        if (entradaError) entradaError.style.display = 'block';
        valido = false;
    } else {
        if (entradaError) entradaError.style.display = 'none';
    }

    // 5. Validar Archivo (Nuevo Requisito Implementado)
    const archivoInput = document.getElementById('identificacion');
    const archivoError = document.getElementById('archivoError');
    const archivoRuta = archivoInput.value;
    // Permitir extensiones PDF, JPG, JPEG, PNG (insensible a mayúsculas/minúsculas)
    const extensionesPermitidas = /(.pdf|.jpg|.jpeg|.png)$/i;

    if (archivoInput.files.length === 0) {
        // Error: No hay archivo seleccionado
        archivoError.style.display = 'block';
        archivoError.innerText = 'La identificación es obligatoria.';
        archivoInput.style.borderColor = '#e74c3c';
        valido = false;
    } else if (!extensionesPermitidas.exec(archivoRuta)) {
        // Error: Formato incorrecto
        archivoError.style.display = 'block';
        archivoError.innerText = 'Formato no válido. Use PDF, JPG o PNG.';
        archivoInput.style.borderColor = '#e74c3c';
        archivoInput.value = ''; // Limpiar el input para obligar a seleccionar de nuevo
        valido = false;
    } else {
        // Archivo correcto
        archivoError.style.display = 'none';
        archivoInput.style.borderColor = '#e0e0e0';
    }

    // SI TODO ES VÁLIDO
    if (valido) {
        // Obtener datos del formulario
        const talleres = Array.from(document.querySelectorAll('input[name="talleres"]:checked'))
            .map(cb => cb.value);

        const datos = {
            nombre: nombre.value,
            email: email.value,
            telefono: telefono.value,
            fechaNacimiento: document.getElementById('fechaNacimiento').value,
            pais: document.getElementById('pais').value,
            tipoEntrada: tipoEntrada.value,
            talleres: talleres,
            archivo: archivoInput.files[0].name,
            comentarios: document.getElementById('comentarios').value
        };

        console.log('Datos del registro:', datos);

        // Mostrar mensaje de éxito
        document.getElementById('successMessage').style.display = 'block';
        // Reemplazar formulario con mensaje final
        document.getElementById('registrationForm').innerHTML = `
            <div style="text-align: center; padding: 40px; color: #666;">
                <h3 style="color: #667eea; margin-bottom: 15px;">¡Gracias por registrarse!</h3>
                <p>Hemos recibido sus datos y el archivo <strong>${archivoInput.files[0].name}</strong>.</p>
                <p>Le enviaremos la confirmación a <strong>${email.value}</strong>.</p>
            </div>
        `;

        // Scroll al inicio
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}