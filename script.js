const inputBox = document.getElementById("input-box");
const dateBox = document.getElementById("date-box");
const timeBox = document.getElementById("time-box");
const listContainer = document.getElementById("list-container");

// Add Task
function addTask() {

  if (inputBox.value === "") {
    alert("Please enter a task");
    return;
  }

  let li = document.createElement("li");

  li.innerHTML = `
    <div class="task-content">

      <div class="left">

        <input type="checkbox" class="check-task">

        <div>
          <p class="task-text">${inputBox.value}</p>

          <small class="task-details">
            📅 ${dateBox.value || "No Date"} 
            ⏰ ${timeBox.value || "No Time"}
          </small>
        </div>

      </div>

      <span class="delete-btn">&times;</span>

    </div>
  `;

  listContainer.appendChild(li);

  inputBox.value = "";
  dateBox.value = "";
  timeBox.value = "";

  saveData();
}

// Handle Complete & Delete
listContainer.addEventListener("click", function (e) {

  // Delete Task
  if (e.target.classList.contains("delete-btn")) {
    e.target.closest("li").remove();
    saveData();
  }

  // Complete Task
  if (e.target.classList.contains("check-task")) {

    let taskItem = e.target.closest("li");

    taskItem.classList.toggle("checked");

    saveData();
  }

});

// Save Data
function saveData() {
  localStorage.setItem("todo-data", listContainer.innerHTML);
}

// Load Saved Tasks
function showTask() {
  listContainer.innerHTML = localStorage.getItem("todo-data");
}

showTask();