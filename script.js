const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");


function addTask() {
  const taskText = input.value.trim();
  if (taskText === "") return;


       const li = document.createElement("li");
        li.textContent = taskText;

     const btnDiv = document.createElement("div");
        btnDiv.classList.add("task-btns");


   const doneBtn = document.createElement("button");
   doneBtn.textContent = "✔";
   doneBtn.classList.add("done");
   doneBtn.onclick = () => li.classList.toggle("completed");

  const delBtn = document.createElement("button");
  delBtn.textContent = "✖";
  delBtn.classList.add("delete");
  delBtn.onclick = () => li.remove();



    btnDiv.appendChild(doneBtn);
     btnDiv.appendChild(delBtn);
    li.appendChild(btnDiv);
    taskList.appendChild(li);
     input.value = "";
}

addBtn.addEventListener("click", addTask);
input.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});
