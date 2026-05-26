let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

document.getElementById("taskForm").onsubmit = function(e) {
  e.preventDefault(); // prevent reload

  const name = document.getElementById("taskName").value;
  const desc = document.getElementById("taskDesc").value;

  const newTask = {
    id: Date.now(),
    name,
    description: desc
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  e.target.reset();
};


function renderTasks(filterKeyword = "") {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks
    .filter(task => task.name.includes(filterKeyword) || task.description.includes(filterKeyword))
    .map(task => {
      const li = document.createElement("li");
      li.className = "task-item";
      li.innerHTML = `
        <span><strong>${task.name}</strong>: ${task.description}</span>
        <button onclick="deleteTask(${task.id})">Delete</button>
      `;
      list.appendChild(li);
    });
}


function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}


document.getElementById("filterInput").addEventListener("input", function(e) {
  renderTasks(e.target.value);
});


function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


renderTasks();


document.getElementById("getWeather").addEventListener("click", async () => {
  const city = document.getElementById("cityInput").value;
  const resultDiv = document.getElementById("weatherResult");

  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_API_KEY&units=metric`);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    resultDiv.innerHTML = `🌍 ${data.name}: 🌡️ ${data.main.temp}°C`;
  } catch (error) {
    resultDiv.innerHTML = "❌ Error fetching weather data";
  }
});
