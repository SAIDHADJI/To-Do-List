const ul = document.getElementById("ul");
const changeTaskBox = document.getElementById("changeTaskBox");
const contentBox = document.getElementById("contentBox");
const modifyInput = document.getElementById("modifyInput");
const overlay = document.getElementById("overlay");
const addTaskBtn = document.getElementById("addTaskBtn");
const cancel = document.getElementById("cancel");
const save = document.getElementById("save");
let input = document.getElementById("addTask");
let currentLi = null;

// Load todos from localStorage
let todos = JSON.parse(localStorage.getItem("todos")) || [];
todos.forEach((todo) => addTaskToDOM(todo));

addTaskBtn.addEventListener("click", () => {
  let inputValue = input.value.trim();
  if (inputValue === "") return;

  const todo = { id: Date.now(), text: inputValue, done: false };
  todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(todos));

  addTaskToDOM(todo);
  translatePage(language.textContent === "English" ? "en" : "ar");
  input.value = "";
});

function addTaskToDOM(todo) {
  const taskBox = document.createElement("div");
  const li = document.createElement("li");
  const hr = document.createElement("hr");
  const divBtns = document.createElement("div");
  const validBtn = document.createElement("button");
  validBtn.setAttribute("data-translate", "valid");
  const doneIcone = document.createElement("i");
  const modifyBtn = document.createElement("button");
  modifyBtn.setAttribute("data-translate", "modify");
  const modifyIcone = document.createElement("i");
  const deleteBtn = document.createElement("button");
  deleteBtn.setAttribute("data-translate", "delete");
  const deleteIcone = document.createElement("i");

  taskBox.className =
    "flex flex-col gap-2 p-2 sm:mr-1 bg-white border border-gray-200 rounded-lg";
  li.className = "tracking-wide";
  hr.className = "text-gray-200";
  divBtns.className = "space-x-2 sm:space-x-4";
  validBtn.className =
    "w-8 h-8 bg-green-500 rounded-full text-sm text-white font-medium cursor-pointer";
  doneIcone.className = "fa-solid fa-check";
  modifyBtn.className =
    "w-8 h-8 bg-orange-500 rounded-full text-sm text-white font-medium cursor-pointer";
  modifyIcone.className = "fa-solid fa-pencil";
  deleteBtn.className =
    "w-8 h-8 bg-red-500 rounded-full text-sm text-white font-medium cursor-pointer";
  deleteIcone.className = "fa-solid fa-trash-can";

  // validBtn.textContent = "Done";
  // modifyBtn.textContent = "Edit";
  // deleteBtn.textContent = "Delete";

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
  validBtn.appendChild(doneIcone);
  divBtns.appendChild(modifyBtn);
  modifyBtn.appendChild(modifyIcone);
  divBtns.appendChild(deleteBtn);
  deleteBtn.appendChild(deleteIcone);

  taskBox.dataset.id = todo.id;

  validBtn.addEventListener("click", () => {
    li.classList.toggle("line-through");
    li.classList.toggle("text-gray-500");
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

save.addEventListener("click", () => {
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
});

cancel.addEventListener("click", () => {
  contentBox.classList.remove("blur-sm");
  changeTaskBox.classList.add("hidden");
  overlay.classList.add("hidden");
});

// Translation
import translations from "./translations.js";

const language = document.getElementById("language");
const languages = document.getElementById("languages");
const en = document.getElementById("en");
const ar = document.getElementById("ar");

function applyLanguage(lang) {
  const allElements = document.querySelectorAll("[data-translate]");

  allElements.forEach((el) => {
    const key = el.getAttribute("data-translate");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  document.dir = lang === "ar" ? "rtl" : "ltr";

  const placeholder = document.getElementById("addTask");
  placeholder.placeholder = lang === "ar" ? "أضف مهمة" : "Add Task";

  language.textContent = lang === "ar" ? "العربية" : "English"
}

function translatePage(lang) {
  localStorage.setItem("language", lang);
  applyLanguage(lang);
}


window.onload = () => {
  const saveLang = localStorage.getItem("language");

  if (saveLang) {
    applyLanguage(saveLang);
  } else {
    applyLanguage("en");
  }
}

language.addEventListener("click", () => {
  languages.classList.toggle("hidden");
});

en.addEventListener("click", () => {
  translatePage("en");
  languages.classList.add("hidden");
});

ar.addEventListener("click", () => {
  translatePage("ar");
  languages.classList.add("hidden");
});
