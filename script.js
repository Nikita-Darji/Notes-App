// let todos = [
//   {
//     id: 1736942000001,
//     name: "Complete Assignment",
//     priority: "High",
//     description: "Finish Angular CRUD module.",
//     dueDate: "2025-01-18"
//   },
//   {
//     id: 1736942000002,
//     name: "Call Doctor",
//     priority: "Medium",
//     description: "Book an appointment for Monday",
//     dueDate: "2025-01-22"
//   },
//   {
//     id: 1736942000003,
//     name: "Read Book",
//     priority: "Low",
//     description: "Read 20 pages of clean code",
//     dueDate: "2025-01-25"
//   }
// ];

// 
let nam = document.querySelector("#nam")
let desc = document.querySelector("#desc")
let duedate = document.querySelector("#duedate")
let pri = document.querySelector("#pri")
let addTask = document.querySelector('#addTask')
let close = document.querySelector('#close')

let btnhigh = document.querySelector('#btnhigh')
let btnmedium = document.querySelector('#btnmedium')
let btnlow = document.querySelector('#btnlow')



let add = document.querySelector('#add')

let formSection = document.querySelector('.form-section')

let main = document.querySelector('.main')


//-----------API----------///
let todo = JSON.parse(localStorage.getItem("todoAPI")) || [];

if(!todo || todo.length===0){
fetch("./todo.json")
.then(res=>res.json())
.then(data=>{
  todo=data
  localStorage.setItem("todoAPI",JSON.stringify(todo))
  showData(todo)
})
.catch(err=>console.log("API ERROR:",err))
}else{
  showData()
}



//-----------API----------///


//toggle Form
add.addEventListener('click',function(){
    formSection.style.display="flex";
})
close.addEventListener('click',function(e){
    e.preventDefault();
    formSection.style.display="none";
})
//toggle Form

function showData(list = todo){

    main.innerHTML=""
    list.forEach(e=>{
         let container = document.createElement('div')
        container.classList.add('container')

        container.innerHTML=`<div class="contain">
                <div class="upper-part">
                    <h2 class="${e.priority.toLowerCase()}">${e.priority}</h2>
                    <p>${e.dueDate}</p>
                 </div>
                <div class="desc">
                    <h4>${e.name}</h4>
                    <p>${e.description}</p>
                </div>
                <div class="down-btn"><button onClick="updateTodo(${e.id})">Update</button><button onClick="deleteTodo(${e.id})">Delete</button></div>
            </div>`;

        main.appendChild(container)
    })
}
// localStorage.clear()
showData()

let editID=null;

function addTodo(){

  if(editID){
      todo = todo.map(e=>
        e.id === editID?
        {
          ...e,
          name:nam.value,  //form data
          description:desc.value,
          priority:pri.value,
          dueDate:duedate.value,
        }:e
      )

      editID=null
      localStorage.setItem("todo",JSON.stringify(todo))
      showData()
      formSection.style.display="none"
      return
    }

    let addTask={
    id:Date.now(),
    name: nam.value,
    priority:pri.value,
    description:desc.value,
    dueDate:duedate.value,
    }
    // saveLocal(addTask)  localStorage
    fakeAPI(addTask)
}
function fakeAPI(addTask){
  console.log("Sending to fake API:");
  
  setTimeout(()=>{
    todo.push(addTask)
    localStorage.setItem('todoAPI',JSON.stringify(todo))
    showData(todo)
    alert("Data Fatched from Fake API")
    
  },5000)
}
function saveLocal(addTask){

    todo.push(addTask)
    localStorage.setItem("todo",JSON.stringify(todo))
    showData()

}

addTask.addEventListener("click",function(e){
    e.preventDefault();
    addTodo();
    formSection.style.display="none"
    e.target.form.reset();

})

function deleteTodo(id){
    todo = todo.filter(e=>{
      return  e.id !== id
    })
    localStorage.setItem('todo',JSON.stringify(todo))
    showData()
}

function updateTodo(id){
  edit = todo.find(e=>e.id == id)

  editID = id;

    nam.value = edit.name,
    pri.value=edit.priority,
    desc.value = edit.description,
    duedate.value = edit.dueDate
  
    formSection.style.display="flex";

}

let high = false;
let medium = false;
let low = false;

btnhigh.addEventListener('click',function(){
  high =!high

  if(high){
    let highTask = todo.filter( e=>
      e.priority==="High"
    )
    if(highTask.length>0){
      showData(highTask)
    }else{
        main.innerHTML=`<div class="no-data">No Data Found</div>`
    }
  }else{
    showData()
  }
})
btnmedium.addEventListener('click',function(){
  medium =!medium

  if(medium){
    let mediumTask = todo.filter( e=>
      e.priority==="Medium"
    )
    if(mediumTask.length>0){
      showData(mediumTask)
    }else{
        main.innerHTML=`<div class="no-data">No Data Found</div>`
    }
  }else{
    showData()
  }
})
btnlow.addEventListener('click',function(){
  low =!low

  if(low){
    let lowTask = todo.filter( e=>
      e.priority==="Low"
    )
    if(lowTask.length>0){
      showData(lowTask)
    }else{
        main.innerHTML=`<div class="no-data">No Data Found</div>`
    }
  }else{
    showData()
  }
})




