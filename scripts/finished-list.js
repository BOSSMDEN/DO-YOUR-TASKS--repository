export const finishedTodoList = JSON.parse(localStorage.getItem('finishedTodoList')) || [];

export function saveFinishedToLocalStorage(){
  localStorage.setItem('finishedTodoList',JSON.stringify(finishedTodoList));
}