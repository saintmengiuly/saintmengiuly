const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const dateInput = document.getElementById("dateInput");
const todoList = document.getElementById("todoList");
const filterTodo = document.getElementById("filterTodo");

let todos = [];

todoForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Validate Input Form
    if (todoInput.value === "" || dateInput.value === "") {
        alert("Please fill in all fields!");
        return;
    }

    const todo = {
        text: todoInput.value,
        date: dateInput.value
    };

    todos.push(todo);
    todoInput.value = "";
    dateInput.value = "";

    displayTodos();
});

filterTodo.addEventListener("change", displayTodos);

function displayTodos() {
    todoList.innerHTML = "";

    const today = new Date().toISOString().split("T")[0];

    let filteredTodos = todos;

    if (filterTodo.value === "today") {
        filteredTodos = todos.filter(todo => todo.date === today);
    }

    filteredTodos.forEach((todo, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <div>
                <strong>${todo.text}</strong><br>
                <span>${todo.date}</span>
            </div>
            <button class="delete-btn" onclick="deleteTodo(${index})">X</button>
        `;

        todoList.appendChild(li);
    });
}

function deleteTodo(index) {
    todos.splice(index, 1);
    displayTodos();
}