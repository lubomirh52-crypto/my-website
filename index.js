console.log('Hello From Console');

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const counter = document.getElementById('counter');

let todos = JSON.parse(localStorage.getItem('todos') || '[]');

function save() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function render() {
  list.innerHTML = '';

  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    if (todo.done) li.classList.add('done');

    const text = document.createElement('span');
    text.textContent = todo.text;

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Видалити';
    removeBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      todos.splice(index, 1);
      save();
      render();
    });

    li.addEventListener('click', () => {
      todo.done = !todo.done;
      save();
      render();
    });

    li.append(text, removeBtn);
    list.appendChild(li);
  });

  const left = todos.filter((t) => !t.done).length;
  counter.textContent = todos.length
    ? `Залишилось завдань: ${left} з ${todos.length}`
    : 'Поки що завдань немає';
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.push({ text, done: false });
  input.value = '';
  save();
  render();
});

render();
