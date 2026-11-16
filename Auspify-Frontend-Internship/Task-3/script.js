// 1. Grab the HTML elements we need
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

// 2. Load tasks from Local Storage when the page opens
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// 3. Function to display tasks on the screen
function renderTasks() {
    taskList.innerHTML = ''; // Clear the current list first

    tasks.forEach((task, index) => {
        // Create a new <li> element
        const li = document.createElement('li');
        
        // Create a <span> for the text so we can click it to complete
        const span = document.createElement('span');
        span.innerText = task.text;
        // If the task is completed, add the strikethrough class
        if (task.completed) {
            span.classList.add('completed');
        }
        
        // Clicking the text toggles completion
        span.addEventListener('click', () => {
            task.completed = !task.completed; // Toggle true/false
            saveAndRender(); // Save and redraw
        });

        // Create the Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.innerText = 'Delete';
        deleteBtn.classList.add('delete-btn');
        
        // Clicking delete removes the task from the array
        deleteBtn.addEventListener('click', () => {
            tasks.splice(index, 1); // Remove 1 item at this index
            saveAndRender();
        });

        // Put the text and button inside the <li>
        li.appendChild(span);
        li.appendChild(deleteBtn);
        
        // Put the <li> inside the <ul>
        taskList.appendChild(li);
    });
}

// 4. Function to save to Local Storage and update the screen
function saveAndRender() {
    // Save the array to Local Storage (convert to string first)
    localStorage.setItem('tasks', JSON.stringify(tasks));
    // Update the screen
    renderTasks();
}

// Function to add a new task
addBtn.addEventListener('click', () => {
    const text = taskInput.value;
    
    // Don't add empty tasks
    if (text === '') return; 

    // Add the new task object to the array
    tasks.push({ text: text, completed: false });
    
    // Clear the input box
    taskInput.value = '';
    
    // Save and update screen
    saveAndRender();
});

// 6. Load the tasks when the page first loads
renderTasks();