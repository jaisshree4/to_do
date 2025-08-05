const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const clearCompleted = document.getElementById('clearCompleted');
const themeToggle = document.getElementById('themeToggle');

// Load from localStorage
window.onload = () => {
  const saved = localStorage.getItem('tasks');
  if (saved) {
    taskList.innerHTML = saved;
    addListenersToTasks();
  }
  updateTaskCount();
};

function saveTasks() {
  localStorage.setItem('tasks', taskList.innerHTML);
}

function addTask(text) {
  const li = document.createElement('li');
  li.textContent = text;

  // Toggle complete
  li.addEventListener('click', () => {
    li.classList.toggle('completed');
    saveTasks();
    updateTaskCount();
  });

  // Double click to edit
  li.addEventListener('dblclick', () => {
    const newText = prompt("Edit task:", li.firstChild.textContent.trim());
    if (newText !== null && newText.trim() !== "") {
      li.firstChild.textContent = newText;
      saveTasks();
    }
  });

  // Remove button
  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'X';
  removeBtn.className = 'remove-btn';
  removeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    li.remove();
    saveTasks();
    updateTaskCount();
  });

  li.appendChild(removeBtn);
  taskList.appendChild(li);
  taskInput.value = '';
  updateTaskCount();
  saveTasks();
}

function addListenersToTasks() {
  document.querySelectorAll('li').forEach(li => {
    li.addEventListener('click', () => {
      li.classList.toggle('completed');
      saveTasks();
      updateTaskCount();
    });

    li.addEventListener('dblclick', () => {
      const newText = prompt("Edit task:", li.firstChild.textContent.trim());
      if (newText !== null && newText.trim() !== "") {
        li.firstChild.textContent = newText;
        saveTasks();
      }
    });

    li.querySelector('.remove-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      li.remove();
      saveTasks();
      updateTaskCount();
    });
  });
}

function updateTaskCount() {
  const total = taskList.querySelectorAll('li:not(.completed)').length;
  taskCount.textContent = `${total} task${total !== 1 ? 's' : ''}`;
}

addBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if (text) addTask(text);
});

// Press Enter to add
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addBtn.click();
  }
});

clearCompleted.addEventListener('click', () => {
  document.querySelectorAll('li.completed').forEach(li => li.remove());
  saveTasks();
  updateTaskCount();
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});
