
// Sistema de filtrado y conexión con backend
class TaskManager {
  constructor() {
    this.tareas = [];
    this.filtroActual = 'todas';
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.cargarTareas();
    this.actualizarContadores();
  }

  setupEventListeners() {
    // Event listeners para los botones de filtro
    document.querySelectorAll('.task-btn[data-filter]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const filtro = e.currentTarget.getAttribute('data-filter');
        this.aplicarFiltro(filtro);
      });
    });
  }

  async cargarTareas(filtro = 'todas') {
    try {
      const response = await fetch(`http://localhost:3000/api/tareas/${filtro}`);
      this.tareas = await response.json();
      this.filtroActual = filtro;
      this.renderizarTareas();
    } catch (error) {
      console.error('Error cargando tareas:', error);
      // Para pruebas, usa datos de ejemplo si el servidor no está corriendo
      this.usarDatosEjemplo();
    }
  }

  usarDatosEjemplo() {
    // Datos de ejemplo para cuando el backend no esté disponible
    this.tareas = [
      { id: 1, titulo: "Diseñar interfaz", fecha_limite: "2025-11-25", encargado: "Abigail", estado: "completada" },
      { id: 2, titulo: "Desarrollar backend", fecha_limite: "2025-11-25", encargado: "Gibran", estado: "en-progreso" },
      { id: 3, titulo: "Testing", fecha_limite: "2025-11-25", encargado: "Selina", estado: "pendiente" },
      { id: 4, titulo: "Documentación", fecha_limite: "2025-11-25", encargado: "Angel", estado: "vencida" }
    ];
    this.renderizarTareas();
  }

  async actualizarContadores() {
    try {
      const response = await fetch('http://localhost:3000/api/contadores');
      const contadores = await response.json();
      this.actualizarNumerosContadores(contadores);
    } catch (error) {
      console.error('Error actualizando contadores:', error);
      // Contadores de ejemplo
      this.actualizarNumerosContadores({
        total: 4,
        completadas: 1,
        en_progreso: 1,
        pendientes: 1,
        vencidas: 1
      });
    }
  }

  actualizarNumerosContadores(contadores) {
    document.querySelector('[data-filter="todas"] .icon').textContent = contadores.total;
    document.querySelector('[data-filter="completada"] .icon').textContent = contadores.completadas;
    document.querySelector('[data-filter="en-progreso"] .icon').textContent = contadores.en_progreso;
    document.querySelector('[data-filter="pendiente"] .icon').textContent = contadores.pendientes;
    document.querySelector('[data-filter="vencida"] .icon').textContent = contadores.vencidas;
  }

  aplicarFiltro(filtro) {
    // Remover clase active de todos los botones
    document.querySelectorAll('.task-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    
    // Agregar clase active al botón clickeado
    document.querySelector(`[data-filter="${filtro}"]`).classList.add('active');
    
    this.cargarTareas(filtro);
  }

  renderizarTareas() {
    const tasksContainer = document.querySelector('.content');
    
    // Encontrar el contenedor de las filas de tareas (después del header)
    const header = tasksContainer.querySelector('.task-row.header');
    const existingTasks = tasksContainer.querySelectorAll('.task-row:not(.header)');
    
    // Eliminar tareas existentes
    existingTasks.forEach(task => task.remove());
    
    // Agregar las nuevas tareas después del header
    this.tareas.forEach(tarea => {
      const taskRow = this.crearFilaTarea(tarea);
      header.insertAdjacentElement('afterend', taskRow);
    });
  }

  crearFilaTarea(tarea) {
    const row = document.createElement('div');
    row.className = `task-row ${this.obtenerClaseEstado(tarea.estado)}`;
    
    row.innerHTML = `
      <span>${tarea.id.toString().padStart(3, '0')}</span>
      <span>${tarea.titulo}</span>
      <span>${this.formatearFecha(tarea.fecha_limite)}</span>
      <span>${tarea.encargado}</span>
      <span>${this.formatearEstado(tarea.estado)}</span>
    `;
    
    return row;
  }

  obtenerClaseEstado(estado) {
    const clases = {
      'completada': 'completed',
      'en-progreso': 'in-progress',
      'pendiente': 'pending',
      'vencida': 'overdue'
    };
    return clases[estado] || '';
  }

  formatearEstado(estado) {
    const estados = {
      'completada': 'Completada',
      'en-progreso': 'En Progreso',
      'pendiente': 'Pendiente',
      'vencida': 'Vencida'
    };
    return estados[estado] || estado;
  }

  formatearFecha(fechaString) {
    const fecha = new Date(fechaString);
    const opciones = { day: 'numeric', month: 'short', year: 'numeric' };
    return fecha.toLocaleDateString('es-ES', opciones);
  }
}

// Agrega estos estilos CSS para el botón activo
const style = document.createElement('style');
style.textContent = `
  .task-btn.active {
    background: rgba(255,255,255,0.2);
    border-radius: 8px;
    margin-left: -15px;
    margin-right: 5px;
  }
`;
document.head.appendChild(style);

// Inicializar el sistema cuando la página cargue
document.addEventListener('DOMContentLoaded', () => {
  new TaskManager();
});
