const btn = document.getElementById('btn');
const input = document.getElementById('input');
const spisok = document.getElementById('spisok');

function addTask() {
  const text = input.value.trim();
  
  if (text === '') return;

  const li = document.createElement('li');
  li.textContent = text;
  li.style.cursor = 'pointer';

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '🗑️';
  deleteBtn.onclick = (e) => {
    e.stopPropagation();
    li.remove();
  }

  li.onclick = function() {
    const done = document.getElementById('done');
    li.classList.add('completed');
    done.appendChild(li);
  }

  li.appendChild(deleteBtn);
  spisok.appendChild(li);
  input.value = '';
}

btn.onclick = addTask;

input.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') addTask();
});

const defaultTasks = [
  { title: 'Сделать домашнее задание', completed: false },
  { title: 'Купить продукты', completed: false },
  { title: 'Позвонить другу', completed: true },
  { title: 'Убраться дома', completed: false },
  { title: 'Почитать книгу', completed: true },
];

defaultTasks.forEach(todo => {
  const li = document.createElement('li');
  li.textContent = todo.title;
  li.style.cursor = 'pointer';

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '🗑️';
  deleteBtn.onclick = (e) => {
    e.stopPropagation();
    li.remove();
  }

  li.onclick = function() {
    const done = document.getElementById('done');
    li.classList.add('completed');
    done.appendChild(li);
  }

  li.appendChild(deleteBtn);

  if (todo.completed) {
    const done = document.getElementById('done');
    li.classList.add('completed');
    done.appendChild(li);
  } else {
    spisok.appendChild(li);
  }
});