const baseUrl = 'https://jsonplaceholder.typicode.com/todos';


function getTodos(){
  fetch(baseUrl.concat('?_limit=5'))
  .then(res => res.json())
  .then(data => {
    data.forEach((todo) => addTodoToDOM(todo));
  });
}

function addTodoToDOM(todo) {
  const div = document.createElement("div");
  div.classList.add("todo-item");
  if (todo?.completed) {
    div.classList.add("todo-complete");
  }
  div.setAttribute('data-id', todo?.id)
  const node = document.createTextNode(todo?.title);
  div.appendChild(node);
  const list = document.getElementById("todo-list");
  list.appendChild(div);
}

function createTodo(e){
  e.preventDefault();
  console.log(e.target.firstElementChild.value);
  const new_todo = {
    title: e.target.firstElementChild.value,
    completed: false
  }

  fetch(baseUrl,
    {
      method: 'POST',
      body: JSON.stringify(new_todo),
      headers: {
        'Content-Type': 'application/json'
      }
    }
  )
  .then(res => res.json())
  .then(data => addTodoToDOM(data))
  .catch(error => console.error(error));
}

function toggleComplete(e){
  if(e.target.classList.contains('todo-item')){
    e.target.classList.toggle('todo-complete');
    const id = e.target.dataset.id;
    updateTodo(id,e.target.classList.contains('todo-complete'));
  }
}

function updateTodo(id,completed){
  fetch(`${baseUrl}/${id}`,{
    method: 'PUT',
    body: JSON.stringify({completed}),
    headers: {
      'Content-Type': 'application/json'
    }
  }).then(res => res.json())
    .then(data => console.log(data))
    .catch(error => console.error(error));
}

function deleteTodo(e) {
  if (e.target.classList.contains("todo-item")) {
    const id = e.target.dataset.id;
    fetch(`${baseUrl}/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => e.target.remove());
  }
}

const init = () => {
  document.addEventListener('DOMContentLoaded', getTodos);
  document.getElementById('add-todo').addEventListener('submit', createTodo);
  document.getElementById('todo-list').addEventListener('click', toggleComplete);
  document.getElementById('todo-list').addEventListener('dblclick', deleteTodo);
}

init();