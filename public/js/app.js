let editId = null;

// LOGIN
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('user').value;
    const password = document.getElementById('pass').value;

    const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    if (data.success) {
        document.getElementById('login-section').classList.add('d-none');
        document.getElementById('main-content').style.display = 'block';
        cargarCitas();
    } else {
        alert('❌ Usuario o clave incorrectos');
    }
});

// CARGAR TABLA
async function cargarCitas() {
    const res = await fetch('/api/tareas');
    const citas = await res.json();
    const tabla = document.getElementById('tablaCitas');
    tabla.innerHTML = '';
    citas.forEach(c => {
        tabla.innerHTML += `
            <tr class="align-middle">
                <td><strong>${c.nombre_mascota}</strong><br><small>${c.especie}</small></td>
                <td>${c.dueno}</td>
                <td>${new Date(c.fecha).toLocaleDateString()}</td>
                <td>
                    <button onclick='prepararEdicion(${JSON.stringify(c)})' class="btn btn-info btn-sm">✏️</button>
                    <button onclick="eliminarCita(${c.id})" class="btn btn-danger btn-sm">🗑️</button>
                </td>
            </tr>`;
    });
}

// EDITAR
function prepararEdicion(c) {
    editId = c.id;
    document.getElementById('mascota').value = c.nombre_mascota;
    document.getElementById('especie').value = c.especie;
    document.getElementById('dueno').value = c.dueno;
    document.getElementById('fecha').value = c.fecha.split('T')[0];
    document.getElementById('motivo').value = c.motivo;
    document.querySelector('#formCita button').innerText = "Actualizar Cita";
}

// GUARDAR
document.getElementById('formCita').addEventListener('submit', async (e) => {
    e.preventDefault();
    const datos = {
        id: editId,
        nombre_mascota: document.getElementById('mascota').value,
        especie: document.getElementById('especie').value,
        dueno: document.getElementById('dueno').value,
        fecha: document.getElementById('fecha').value,
        motivo: document.getElementById('motivo').value
    };
    await fetch('/api/tareas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });
    editId = null;
    e.target.reset();
    document.querySelector('#formCita button').innerText = "Guardar Registro";
    cargarCitas();
});

async function eliminarCita(id) {
    if (confirm('¿Eliminar?')) {
        await fetch(`/api/tareas/${id}`, { method: 'DELETE' });
        cargarCitas();
    }
}