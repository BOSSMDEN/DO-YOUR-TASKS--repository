import { finishedTodoList, saveFinishedToLocalStorage } from "./finished-list.js";

const todoList = JSON.parse(localStorage.getItem('todoList')) || [];


renderTodoList();

document.querySelector('.js-add-button')
.addEventListener('click',() =>{ addToList() });

const signElement = document.querySelector('.js-header-right');
let signedIn = localStorage.getItem('signedIn') || 0;
signIn(signedIn);

signElement.addEventListener('click',(() =>{
  signedIn = '1';
  localStorage.setItem('signedIn',signedIn);
  signIn(signedIn);
})
);


function signIn(signedIn){
  if(signedIn === '1'){
    signElement.innerHTML = `
      <button class="finished-list js-finished-list sign-in-button"> <a style="color:white;" href="DYT-FINISHED.html">Finished</a></button>
      <button class="sign-in-button js-sign-in-button">
        <img class="profile-pic" src="images/F8K3lvYXsAASi3x.jpg">
        <div>BOSSMDEN</div>
      </button>
    `
  }

}


function renderTodoList(){
  let todoListHTML = '';
  
  todoList.forEach((todoObject) => {
    const {todoName , todoDate} = todoObject;
    const html = `
      <div class="todo-item">
        <div class="todo-name">${todoName}</div>
        <div class="todo-time">${todoDate}</div>
        <button class="finish-button js-finish-button">FINISH</button>
        <button class="remove-button js-remove-button">REMOVE</button>
      </div>
      `
    todoListHTML += html;
  });

  document.querySelector('.js-todo-grid')
    .innerHTML = todoListHTML ;

  document.querySelectorAll('.js-remove-button')
    .forEach((removeButton, index) => {
      removeButton.addEventListener('click', () =>{
        todoList.splice(index, 1);
        saveFinishedToLocalStorage();
        renderTodoList();
        saveToLocalStorage();
      })
    });

  document.querySelectorAll('.js-finish-button')
    .forEach((finishButton, index) => {
      finishButton.addEventListener('click', () =>{
        const finishedtodo = todoList[index];
        finishedTodoList.push(finishedtodo);
        todoList.splice(index,1);
        
        renderTodoList();
        saveFinishedToLocalStorage();
        saveToLocalStorage();
      })
    });
  
};

function addToList() {
  const nameInputElement = document.querySelector('.js-add-todo-name');
  const todoName = nameInputElement.value;
  const dateInputElement = document.querySelector('.js-add-todo-time');
  const todoDate = dateInputElement.value;

  if(todoName && todoDate){
    todoList.push({todoName, todoDate});
    renderTodoList();
    saveFinishedToLocalStorage();
    saveToLocalStorage();
  }


};

function saveToLocalStorage(){
  localStorage.setItem('todoList',JSON.stringify(todoList));
}