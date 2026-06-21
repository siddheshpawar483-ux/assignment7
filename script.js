const taskform = document.querySelector("#taskForm");
const newTask = document.querySelector("#new-task");
const close = document.querySelector("#close");
const dark = document.querySelector("#dark");
const body = document.querySelector("body");
const form = document.querySelector("form");
const taskList = document.querySelector("#tasks");

let taskArr = [];
let updateIndex = null;

/*  DARK MODE  */
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") body.classList.add("dark");

dark.addEventListener("click", () => {
    body.classList.toggle("dark");
    if (body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});

/*  FORM OPEN/CLOSE  */
newTask.addEventListener("click", () => {
    taskform.style.display = "flex";
});

close.addEventListener("click", () => {
    taskform.style.display = "none";
});


const ui = () => {
    taskList.innerHTML = "";

    taskArr.forEach((elem, index) => {
        taskList.innerHTML += `
        <div class="heading">
            <div>
                <h3 style="${elem.completed ? 'text-decoration: line-through;' : ''}">
                    ${elem.task}
                </h3>
                <p>Description: ${elem.description || ''}</p>
                <p>Category: ${elem.category}</p>
            </div>
            
            <div class="btns">
                <button class="update" data-index="${index}">Update</button>
                <button class="comp" data-index="${index}">
                    ${elem.completed ? "Completed" : "Complete"}
                </button>
                <button class="del" data-index="${index}">Delete</button>
            </div>
        </div>
        `;
    });
};


form.addEventListener("submit", (event) => {
    event.preventDefault();

    const task = document.querySelector("#taskInput").value;
    const description = document.querySelector("#taskDiscription").value;
    const category = document.querySelector("#category").value;

    if (task.trim() === "" || description.trim() === "" || category.trim() === "") {
        alert("Please fill all fields!");
        return;
    }

    const obj = {
        task,
        description,
        description,
        category,
        completed: false
    };

    if (updateIndex !== null) {
        obj.completed = taskArr[updateIndex].completed;
        taskArr[updateIndex] = obj;
        updateIndex = null;
    } else {
        taskArr.push(obj);
    }

    saveData();
    ui();

    form.reset();
    taskform.style.display = "none";
});


taskList.addEventListener("click", (e) => {
    const compBtn = e.target.closest(".comp");
    const delBtn = e.target.closest(".del");
    const updateBtn = e.target.closest(".update");

    
    if (compBtn) {
        const index = Number(compBtn.dataset.index);
        taskArr[index].completed = !taskArr[index].completed;
    }

   
    if (delBtn) {
        const index = Number(delBtn.dataset.index);
        taskArr.splice(index, 1);
    }

    
    if (updateBtn) {
        const index = Number(updateBtn.dataset.index);
        const task = taskArr[index];

        document.querySelector("#taskInput").value = task.task;
        document.querySelector("#taskDiscription").value = task.description || "";
        document.querySelector("#category").value = task.category;

        updateIndex = index;
        taskform.style.display = "flex";
    }

    saveData();
    ui();
});


const saveData = () => {
    localStorage.setItem("taskData", JSON.stringify(taskArr));
};

const getData = () => {
    const data = localStorage.getItem("taskData");
    if (data) {
        taskArr = JSON.parse(data);
        taskArr = taskArr.map(task => ({
            ...task,
            completed: task.completed || false
        }));
    }
};

getData();
ui();