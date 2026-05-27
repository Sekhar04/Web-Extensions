const taskInput =
  document.getElementById("taskInput");

const addBtn =
  document.getElementById("addBtn");

const taskList =
  document.getElementById("taskList");


// LOAD TASKS
chrome.storage.local.get(
  ["tasks"],
  (result) => {

    const tasks =
      result.tasks || [];

    renderTasks(tasks);

  }
);


// ADD TASK
addBtn.addEventListener(
  "click",
  () => {

    const task =
      taskInput.value.trim();

    if (!task) return;

    chrome.storage.local.get(
      ["tasks"],
      (result) => {

        const tasks =
          result.tasks || [];

        tasks.push(task);

        chrome.storage.local.set({
          tasks: tasks
        });

        renderTasks(tasks);

        taskInput.value = "";

      }
    );

  }
);


// RENDER TASKS
function renderTasks(tasks) {

  taskList.innerHTML = "";

  tasks.forEach(
    (task, index) => {

      const li =
        document.createElement("li");

      li.innerHTML = `
        ${task}

        <button
          class="deleteBtn"
          data-index="${index}"
        >
          X
        </button>
      `;

      taskList.appendChild(li);

    }
  );

  // DELETE BUTTONS
  document
    .querySelectorAll(".deleteBtn")
    .forEach((button) => {

      button.addEventListener(
        "click",
        () => {

          const index =
            button.dataset.index;

          chrome.storage.local.get(
            ["tasks"],
            (result) => {

              const tasks =
                result.tasks || [];

              tasks.splice(index, 1);

              chrome.storage.local.set({
                tasks: tasks
              });

              renderTasks(tasks);

            }
          );

        }
      );

    });

}