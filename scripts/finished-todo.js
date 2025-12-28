import {finishedTodoList , saveFinishedToLocalStorage} from './finished-list.js';
renderFinishedList();

function renderFinishedList(){
  let finishListHTML = '';
  
  finishedTodoList.forEach((finishedItem) => {
    const {todoName , todoDate} = finishedItem;
    const html = `
      <div class="todo-item">
        <div class="todo-name">${todoName}</div>
        <div class="todo-time">${todoDate}</div>
        <button class="remove-button js-remove-button">DELETE</button>
      </div>
      `
    finishListHTML += html;
  });

  document.querySelector('.js-todo-grid')
    .innerHTML = finishListHTML ;

  document.querySelectorAll('.js-remove-button')
    .forEach((removeButton, index) => {
      removeButton.addEventListener('click', () =>{
        finishedTodoList.splice(index, 1);
        saveFinishedToLocalStorage();
        renderFinishedList();
      })
    });
  
};