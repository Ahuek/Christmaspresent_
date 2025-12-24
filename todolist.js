tasks=document.getElementById('taskHolder')
toAppendTask=document.getElementById('userTask')
localKey='items'
appendedTasks=[]
function renderTasks(){
    tasks.innerHTML=null
    for (const [idx,item] of Object.entries(appendedTasks)){
        const taskContainer=document.createElement('div')
        taskContainer.style.marginBottom="10px"
        
        const taskLabel=document.createElement('p')
        taskLabel.style.marginRight='10px'
        taskLabel.style.display='inline'
        taskLabel.textContent=item

        const deleteButton=document.createElement('button')
        deleteButton.onclick=()=>deleteTasks(idx)
        deleteButton.textContent='delete'
        
        taskContainer.appendChild(taskLabel)
        taskContainer.appendChild(deleteButton)

        tasks.appendChild(taskContainer)

    }
}
renderTasks()
function saveTask(){
    const stringItems=JSON.stringify(appendedTasks)
    localStorage.setItem(localKey,stringItems)
}

function loadTasks() {
    const itemsToLoad = localStorage.getItem(localKey);
    if (itemsToLoad) {
        try {
            const parsed = JSON.parse(itemsToLoad);
            appendedTasks = parsed.map(item => {
                // If item is a string, keep it; if object, use a property or convert to string
                if (typeof item === 'string') return item;
                if (item && item.name) return item.name; // handle objects with name property
                return item.toString(); // fallback
            });
        } catch {
            appendedTasks = [];
        }
    }
}
function addTask(){
    value=toAppendTask.value
    if (!value){
        alert('You cannot add an empty task')
        return
    }
    appendedTasks.push(value)
    renderTasks()
    toAppendTask.value=''
    saveTask()
    }


function deleteTasks(idx){
    appendedTasks.splice(idx,1)
    renderTasks()
    saveTask()
}
document.addEventListener('DOMContentLoaded',loadTasks)
