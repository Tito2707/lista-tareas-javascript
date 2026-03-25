const input = document.getElementById("task-input");
const boton = document.getElementById("add-task-btn");
const lista = document.getElementById("task-list");


function createTaskElement(taskText) {

  const li = document.createElement("li");
  li.classList.add("task-item");
  li.textContent = taskText;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Eliminar";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  li.appendChild(deleteBtn);
  lista.appendChild(li);

  saveTasks();
}


boton.addEventListener("click", () => {
  const valor = input.value;

  if (valor !== "") {
    createTaskElement(valor);
    input.value = "";
  }
});


function saveTasks() {
  const tareas = document.querySelectorAll(".task-item");

  let tareasArray = [];

  tareas.forEach(tarea => {
    const texto = tarea.firstChild.textContent;
    tareasArray.push(texto);
  });

  localStorage.setItem("tasks", JSON.stringify(tareasArray));
}


function loadTasks() {
  const tareasGuardadas = localStorage.getItem("tasks");

  if (tareasGuardadas) {
    const tareasArray = JSON.parse(tareasGuardadas);

    tareasArray.forEach(tarea => {
      createTaskElement(tarea);
    });
  }
}

loadTasks();