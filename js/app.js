import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';
import { firebaseConfig } from './config.js';

let db;

try {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);

    const statusDiv = document.getElementById('connectionStatus');
    statusDiv.textContent = 'Conectado a Firebase';
    statusDiv.classList.remove('disconnected');
    statusDiv.classList.add('connected');

    console.log('Firebase inicializado correctamente');
} catch (error) {
    console.error('Error al inicializar Firebase:', error);
    const statusDiv = document.getElementById('connectionStatus');
    statusDiv.textContent = 'Error de conexión - Revisa config.js';
}

const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addButton.click();
    }
});

addButton.addEventListener('click', () => {
});

// - Crear tarea (CREATE)
// - Leer tareas (READ)
// - Actualizar tarea (UPDATE)
// - Eliminar tarea (DELETE)

