
 var todos = []
    var inputElement = document.getElementById("todo")
    var addBtn = document.getElementById("add-btn")
    var updateBtn = document.getElementById("update-btn")
    

    function addTodo() {
      if (inputElement.value.trim() === '') {
        alert("Please write something!")
        return
      }
      todos.push(inputElement.value.trim())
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
      showList()
    }

    function editTodo(index) {
      inputElement.value = todos[index]
    
      addBtn.style.display = "none"
      updateBtn.style.display = "inline"

      updateBtn.onclick = function () {
        updateTodo()
      }
    }

    function updateTodo() {
      if (inputElement.value.trim() === '') {
        alert("Please write something!")
        return
      }
      todos.splice(currentIndex, 1, inputElement.value.trim())
      inputElement.value = ""
      
      addBtn.style.display = "inline"
      updateBtn.style.display = "none"
      showList()
    }