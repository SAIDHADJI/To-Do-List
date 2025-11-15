const ul = document.getElementById("ul");
const changeTaskBox = document.getElementById("changeTaskBox");
const contentBox = document.getElementById("contentBox");
const modifyInput = document.getElementById("modifyInput");
const overlay = document.getElementById("overlay");

let currentLi = null;

// Load todos from localStorage
let todos = JSON.parse(localStorage.getItem("todos")) || [];
todos.forEach(todo => addTaskToDOM(todo));

function addTaskBtn() {
  let input = document.getElementById("addTask");
  let inputValue = input.value.trim();
  if (inputValue === "") return;

  const todo = { id: Date.now(), text: inputValue, done: false };
  todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(todos));

  addTaskToDOM(todo);
  input.value = "";
}

function addTaskToDOM(todo) {
  const taskBox = document.createElement("div");
  const li = document.createElement("li");
  const hr = document.createElement("hr");
  const divBtns = document.createElement("div");
  const validBtn = document.createElement("button");
  const modifyBtn = document.createElement("button");
  const deleteBtn = document.createElement("button");

  taskBox.className =
    "flex flex-col gap-2 p-2 sm:mr-1 bg-white border border-gray-200 rounded-lg";
  li.className = "tracking-wide";
  hr.className = "text-gray-200";
  divBtns.className = "space-x-2 sm:space-x-4";
  validBtn.className =
    "px-4 sm:px-6 py-1 bg-green-500 rounded-md text-sm text-white font-medium cursor-pointer";
  modifyBtn.className =
    "px-4 sm:px-6 py-1 bg-orange-500 rounded-md text-sm text-white font-medium cursor-pointer";
  deleteBtn.className =
    "px-4 sm:px-6 py-1 bg-red-500 rounded-md text-sm text-white font-medium cursor-pointer";

  validBtn.textContent = "Valid";
  modifyBtn.textContent = "Modify";
  deleteBtn.textContent = "Delete";

  li.textContent = todo.text;
  if (todo.done) {
    li.classList.add("line-through", "text-gray-500");
    taskBox.classList.add("opacity-50");
    modifyBtn.classList.add("hidden");
    deleteBtn.classList.add("hidden");
  }

  ul.appendChild(taskBox);
  taskBox.appendChild(li);
  taskBox.appendChild(hr);
  taskBox.appendChild(divBtns);
  divBtns.appendChild(validBtn);
  divBtns.appendChild(modifyBtn);
  divBtns.appendChild(deleteBtn);

  taskBox.dataset.id = todo.id;

  validBtn.addEventListener("click", () => {
    li.classList.toggle("line-through");
    li.classList.toggle("text-gray-500");
    taskBox.classList.toggle("opacity-50");
    modifyBtn.classList.toggle("hidden");
    deleteBtn.classList.toggle("hidden");

    todo.done = !todo.done;
    localStorage.setItem("todos", JSON.stringify(todos));
  });

  modifyBtn.addEventListener("click", () => {
    modifyInput.value = li.textContent;

    contentBox.classList.add("blur-sm");
    changeTaskBox.classList.remove("hidden");
    overlay.classList.remove("hidden");

    currentLi = li;
  });

  deleteBtn.addEventListener("click", () => {
    taskBox.remove();
    todos = todos.filter((t) => t.id !== todo.id);
    localStorage.setItem("todos", JSON.stringify(todos));
  });
}

function save() {
  if (currentLi) {
    const taskBox = currentLi.parentElement;
    const id = Number(taskBox.dataset.id);

    currentLi.textContent = modifyInput.value;

    const index = todos.findIndex((t) => t.id === id);
    if (index !== -1) {
      todos[index].text = modifyInput.value;
      localStorage.setItem("todos", JSON.stringify(todos));
    }

    contentBox.classList.remove("blur-sm");
    changeTaskBox.classList.add("hidden");
    overlay.classList.add("hidden");
    currentLi = null;
  }
}

function cancel() {
  contentBox.classList.remove("blur-sm");
  changeTaskBox.classList.add("hidden");
  overlay.classList.add("hidden");
}
