const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

const savedTodo = localStorage.getItem("todos");
const todos = savedTodo ? JSON.parse(savedTodo) : [];

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function createTodoNode(todo, index) {
  const li = document.createElement("li");

  //checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = !!todo.completed;
  checkbox.addEventListener("change", () => {
    todo.completed = checkbox.checked;
    textSpan.style.textDecoration = todo.completed ? "line-through" : "";
    saveTodos();
  });

  const textSpan = document.createElement("span");
  textSpan.textContent = todo.text;
  if (todo.completed) {
    textSpan.style.textDecoration = "line-through";
  }

  //edit
  textSpan.addEventListener("dblclick", () => {
    const newTodo = prompt("edit todo", todo.text);
    if (newTodo !== null) {
      todo.text = newTodo.trim();
      textSpan.textContent = todo.text;
      saveTodos();
    }
  });

  //delete
  const dltBtn = document.createElement("button");
  dltBtn.innerHTML = "Delete";
  dltBtn.addEventListener("click", () => {
    todos.splice(index, 1);
    render();
    saveTodos();
  });

  li.appendChild(checkbox);
  li.appendChild(textSpan);
  li.appendChild(dltBtn);
  return li;
}

function render() {
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const node = createTodoNode(todo, index);
    list.appendChild(node);
  });
}

function addTodo() {
  const text = input.value.trim();
  if (!text) {
    return;
  }

  todos.push({ text, completed: false });
  input.value = "";
  render();
  saveTodos();
}

addBtn.addEventListener("click", addTodo);
input.addEventListener("keydown", (e) => {
  if (e.key == "Enter") {
    addTodo();
  }
});

render();

// //try to load saved todos from localstorage(if any)
// const savedTodo = localStorage.getItem("todos");
// const todos = savedTodo ? JSON.parse(savedTodo) : [];

// function saveTodos() {
//   //save current todos array to localstorage
//   localStorage.setItem("todos", JSON.stringify(todos));
// }

// //create a dom node for todo object and append it to the list
// function createTodoNode(todo, index) {
//   const li = document.createElement("li");

//   //checkbox to toggle completion
//   const checkbox = document.createElement("input");
//   checkbox.type = "checkbox";
//   checkbox.checked = !!todo.completed;
//   checkbox.addEventListener("change", () => {
//   todo.completed = checkbox.checked;

//     //visual feedback: strike-through when completed
//     textSpan.style.textDecoration = todos.completed ? "line-through" : "";
//     saveTodos(); // to save todos to local storage
//   });

//   //text of the todo
//   const textSpan = document.createElement("span");
//   textSpan.textContent = todo.text;
//   textSpan.style.margin = "0 8px";
//   if (todo.completed) {
//     textSpan.style.textDecoration = "line-through";
//   }

//   //add double click event listener to edit todo
//   textSpan.addEventListener("dblclick", () => {
//     const newText = prompt("Edit Todo", todo.text);
//     if (newText !== null) {
//       todo.text = newText.trim();
//       textSpan.textContent = todo.text;
//       saveTodos();
//     }
//   });

//   //delete todo
//   const delBtn = document.createElement("button");
//   delBtn.textContent = "Delete";
//   delBtn.addEventListener("click", () => {
//     todos.splice(index, 1);
//     render();
//     saveTodos();
//   });

//   li.appendChild(checkbox);
//   li.appendChild(textSpan);
//   li.appendChild(delBtn);
//   return li;
// }

// //render the whole todo list from todo array
// function render() {
//   list.innerHTML = "";

//   //recreate each item
//   todos.forEach((todo, index) => {
//     const node = createTodoNode(todo, index);
//     list.appendChild(node);
//   });
// }

// function addTodo() {
//   const text = input.value.trim();
//   if (!text) {
//     return;
//   }

//   //if not empty then push a new todo object
//   todos.push({ text, completed: false });
//   input.value = "";
//   render();
//   saveTodos();
// }

// addBtn.addEventListener("click", addTodo);
// input.addEventListener("keydown", (e) => {
//   if (e.key == "Enter") {
//     addTodo();
//   }
// });
// render();
