var todos = JSON.parse(localStorage.getItem("todos"))|| []; //get item srif aik element leta he
var inputElement = document.getElementById("todo")
var addBtn = document.getElementById("add-btn")
var updateBtn = document.getElementById("update-btn")
var currentIndex = null   // Track the index of todo being edited
 showList()

function addTodo() {
  if (inputElement.value === '') {
    alert("Please write something!")
    return
  }
  todos.push(inputElement.value)
  localStorage.setItem("todos" ,JSON.stringify( todos))
  inputElement.value = ""
  showList()
}

function showList() {
  var listItems = document.getElementById("todo-list")
  listItems.innerHTML = ""

  for (var i = 0; i < todos.length; i++) {
    listItems.innerHTML += `
      <li>
        <span>${todos[i]}</span>
        <div class="actions">
          <button class="delete-btn" onclick="deleteTodo(${i})">Delete</button>
          <button class="update-btn" onclick="editTodo(${i})">Edit</button>
        </div>
      </li>`
  }
}

function deleteTodo(index) {
  todos.splice(index, 1)
    localStorage.setItem("todos" ,JSON.stringify( todos))
  showList()
}

function editTodo(index) {
  inputElement.value = todos[index]
  currentIndex = index   // store the index we want to edit

  addBtn.style.display = "none"
  updateBtn.style.display = "inline"
}

function updateTodo() {
  if (inputElement.value === '') {
    alert("Please write something!")
    return
  }

  todos[currentIndex] = inputElement.value // update the correct todo
  inputElement.value = ""
  currentIndex = null   // reset after updating
  localStorage.setItem("todos" ,JSON.stringify( todos))
  addBtn.style.display = "inline"
  updateBtn.style.display = "none"
  showList()
}
