// Tabs Activas / Completadas
const tabButtons = document.querySelectorAll('.tasks-tab');
const lists = document.querySelectorAll('.tasks-list');

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    tabButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    lists.forEach(list => {
      if (list.dataset.list === tab) {
        list.classList.remove('tasks-list-hidden');
      } else {
        list.classList.add('tasks-list-hidden');
      }
    });
  });
});

// Botón Nueva Tarea (solo demo)
const btnNuevaTarea = document.getElementById('btnNuevaTarea');
if (btnNuevaTarea) {
  btnNuevaTarea.addEventListener('click', () => {
    alert('Aquí puedes implementar el formulario para crear una nueva tarea.');
  });
}
