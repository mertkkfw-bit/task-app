const taskInput=document.getElementById('taskInput');
const importantInput=document.getElementById('important');
const taskList=document.getElementById('taskList');

let tasks=JSON.parse(localStorage.getItem('tasks'))||[];

rolloverTasks();
renderTasks();

function addTask(){
  const title=taskInput.value.trim();
  if(!title){alert('اكتب اسم المهمة');return;}
  const task={
    id:Date.now(),
    title,
    important:importantInput.checked,
    completed:false,
    date:new Date().toDateString()
  };
  tasks.push(task);
  save();renderTasks();
  taskInput.value='';importantInput.checked=false;
}

function renderTasks(){
  taskList.innerHTML='';
  const today=new Date().toDateString();
  const todayTasks=tasks.filter(t=>t.date===today)
    .sort((a,b)=>b.important-a.important);
  todayTasks.forEach(t=>{
    const li=document.createElement('li');
    li.className=`${t.important?'important':''} ${t.completed?'completed':''}`;
    li.innerHTML=`
      <span>${t.title}</span>
      <div class="actions">
        <button onclick="toggleComplete(${t.id})">✔</button>
        <button onclick="deleteTask(${t.id})">🗑</button>
      </div>`;
    taskList.appendChild(li);
  });
}

function toggleComplete(id){
  tasks=tasks.map(t=>t.id===id?{...t,completed:!t.completed}:t);
  save();renderTasks();
}

function deleteTask(id){
  if(!confirm('متأكد من الحذف؟'))return;
  tasks=tasks.filter(t=>t.id!==id);
  save();renderTasks();
}

function rolloverTasks(){
  const today=new Date().toDateString();
  tasks.forEach(t=>{ if(t.date!==today && !t.completed){ t.date=today; } });
  save();
}

function save(){
  localStorage.setItem('tasks',JSON.stringify(tasks));
}
