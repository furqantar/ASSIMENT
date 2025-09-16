let sumall=0;
let sumeven=0;
let sumgreater=0;

let arr=[2,5,8,10,13]
//sumofall
for(i=0; i<arr.length; i++){
    sumall+=arr[i]


}

// sumof greater
   if(arr[i]>7){
    sumgreater+=arr[i]
}



// sum of even//

let myarr=[2,4,8,10,13]
for(let i=0; i<arr.length; i++){
    if(arr[i]%2===0){
        console.log(arr[i])
    }
}




      const input = document.getElementById("taskInput");
      const addBtn = document.getElementById("addBtn");
      const taskList = document.getElementById("taskList");

    
      function addTask() {
        const taskText = input.value.trim();
        if (taskText === "") {
          alert("Please enter a task!");
          return;
        }

        const li = document.createElement("li");
        li.textContent = taskText;

     
        li.addEventListener("click", function () {
          // li.classList.toggle("completed");
        });

      
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", function (e) {
          li.remove();
        });

        li.appendChild(deleteBtn);
        taskList.appendChild(li);

        input.value = ""; 
      }

      // Add task on button click
      addBtn.addEventListener("click", addTask);

      // Add task on Enter key
      input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
          addTask();
        }
      });